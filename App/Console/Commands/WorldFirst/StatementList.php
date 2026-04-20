<?php

namespace App\Console\Commands\WorldFirst;

use GuzzleHttp\Client;
use Illuminate\Console\Command;
use Illuminate\Support\Facades\Log;

class StatementList extends Command
{
    protected $signature = 'worldfirst:statement {--days=1}';
    protected $description = '万里汇交易流水同步（100% 官方 Python 版）';

    public function handle()
    {
        $days = $this->option('days') ?: 1;

        $startTime = now()->subDays($days)->timezone('Asia/Shanghai')->format('Y-m-d\TH:i:sP');
        $endTime = now()->timezone('Asia/Shanghai')->format('Y-m-d\TH:i:sP');

        $this->info("开始同步万里汇交易流水");
        $this->info("时间范围: {$startTime} → {$endTime}");

        try {
            $page = 1;
            $pageSize = 10;
            $totalCount = 0;

            while (true) {
                $this->info("获取第 {$page} 页...");

                $response = $this->inquiryStatementList($startTime, $endTime, $page, $pageSize);

                if ($response['result']['resultStatus'] !== 'S') {
                    $this->error("失败: " . $response['result']['resultCode'] . ' - ' . $response['result']['resultMessage']);
                    break;
                }

                $list = $response['statementList'] ?? [];
                if (empty($list)) {
                    $this->info("无更多数据");
                    break;
                }

                $totalCount += count($list);
                $this->info("本页 " . count($list) . " 条，累计：$totalCount");

                $this->processStatementData($list);

                if ($page >= $response['totalPageNumber']) break;
                $page++;
            }

            $this->info("✅ 同步完成，总计：{$totalCount} 条");

        } catch (\Exception $e) {
            $this->error("异常：" . $e->getMessage());
            Log::error("万里汇同步失败", ['error' => $e->getMessage()]);
        }
    }

    protected function processStatementData($data)
    {
        foreach ($data as $item) {
            Log::info('万里汇流水', [
                'accountingBizNo' => $item['accountingBizNo'] ?? '',
                'transactionId' => $item['transactionId'] ?? '',
                'transactionTime' => $item['transactionTime'] ?? '',
                'amount' => $item['transactionAmount']['value'] ?? 0,
                'currency' => $item['transactionAmount']['currency'] ?? '',
            ]);
        }
    }

    protected function inquiryStatementList($startTime, $endTime, $pageNumber, $pageSize)
    {
        $config = config('worldfirst.world_first');
        $baseUrl = $config['base_url'];
        $clientId = $config['client_id'];
        $connectedAccountId = $config['connected_account_id'];
        $privateKey = $config['private_key'];

        $client = new Client(['timeout' => 30, 'verify' => true]);

        $body = [
            "startTime" => $startTime,
            "endTime" => $endTime,
            "transactionTypeList" => [],
            "currencyList" => [],
            "balanceTypes" => ["NORMAL_BALANCE"],
            "pageSize" => $pageSize,
            "pageNumber" => $pageNumber,
        ];

        $requestTime = now()->timezone('Asia/Shanghai')->format('Y-m-d\TH:i:sP');
        $uri = '/amsin/api/v1/business/account/inquiryStatementList';

        // 官方真实签名（完全复刻 Python）
        $signature = $this->generateOfficialSignature(
            $body,
            $requestTime,
            $privateKey,
            $clientId,
            $uri
        );

        $headers = [
            'Content-Type' => 'application/json; charset=UTF-8',
            'Client-Id' => $clientId,
            'Request-Time' => $requestTime,
            'Connected-AccountId' => $connectedAccountId,
            'Signature' => $signature,
        ];

        $response = $client->post($baseUrl . $uri, [
            'headers' => $headers,
            'json' => $body
        ]);

        return json_decode($response->getBody(), true);
    }

    /**
     * 1:1 完美复刻官方 Python 签名代码
     * 修复：base64 解码私钥 + 标准 PHP OpenSSL 写法
     */
    protected function generateOfficialSignature($body, $requestTime, $privateKeyStr, $clientId, $uri)
    {
        // 1. JSON 编码
        $reqBody = json_encode($body, JSON_UNESCAPED_SLASHES | JSON_UNESCAPED_UNICODE);

        // 2. 官方拼接规则
        $httpMethod = "POST";
        $signContent = $httpMethod . " " . $uri . "\n" . $clientId . "." . $requestTime . "." . $reqBody;

        // 3. 官方 Python 逻辑：先 base64_decode 私钥
        $privateKeyBinary = base64_decode($privateKeyStr);

        // 4. 构造 PHP 可识别的 PEM 私钥（标准写法）
        $pem = "-----BEGIN RSA PRIVATE KEY-----\n";
        $pem .= chunk_split(base64_encode($privateKeyBinary), 64, "\n");
        $pem .= "-----END RSA PRIVATE KEY-----";

        // 5. RSA SHA256 签名
        openssl_sign($signContent, $signature, $pem, OPENSSL_ALGO_SHA256);

        // 6. 输出官方格式 - 使用 keyVersion=1（与官方Python示例一致）
        return "algorithm=RSA256, keyVersion=1, signature=" . base64_encode($signature);
    }
}