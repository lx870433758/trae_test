<?php

// 修复后的签名生成函数
function generateOfficialSignature($body, $requestTime, $privateKeyStr, $clientId, $uri) {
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

// 模拟配置
$config = [
    'base_url' => 'https://open-sea.worldfirst.com',
    'client_id' => '5YHS3U30FE3U02302',
    'connected_account_id' => '2120120267239623',
    'private_key' => 'MIIEvQIBADANBgkqhkiG9w0BAQEFAASCBKcwggSjAgEAAoIBAQDEMm61PW/WuSovMXzOzKv/jmVVWgHYfGC51XhJ4vKCpCTCW55zv02g5edHyUO9EJ5m9owCbeoB4pr4et512fvQLYPZ1dbLgqJbp8xtOOp1o0YzdofI6A0vXPDOl4dPI/AJNURiUi/ryWfhGQRPo+IkS6vpNnMs7hUSM+EA05zWj4mjIvUh1Px4zdPCU6sVedI7uijny00e9atQU4tAAoZaJ9ikvNBYt21+P0BhulCCQF7uoMNJR6vg0Dz3DoEfAc+zNFY9ApacCqlIHl2IdVD4vfLoIIO+QKTRNl0EFdp7BsFuV1PgXNJiEK27Hbe7cBO6Dc+qTrYn8a+Bwb3M6ofnAgMBAAECggEBALEi33VfDLSO5RlK0uZbQAcxZygSZYwxb5sYssvyzQVKca3QzlSuqcXVDGVxv2jZsko/2tTuq9Ib59LkDCnXL1UbYumv+YgwX6nk69rJAlZHncAlCh9H82+JuBiuEopPZg7KOv2SOpXld5Zx4cSNsEUY1RNwB7jPE9MlZ8Y5SGcmBaL5wThK1SggoiTHc21bdncJd1jJcUR+WJ2tE6FDQ2czEWOZpfRREDzI7/j5KZ44QH3lo+pMbebL6lNEwV8igsK21KtK/GRTBhZ8j/ro8gVcnwgrYhUykn0jB5XeQD424eB5DpQQ9dLlAo2JMcTtxNfgrHpzr4NC+l7LDYVKiPECgYEA/ANzLr+RyXUrI4iYzYugf5CzA8qMyRQW6B7Rq1bnf6oQBSj7W0u3iwa4OcEERlKaQ0U6KEOaYU1a8yQNM+uCO/Vvo/Xaq5+7ovsMgCvEpcasMvfRCfW4EAWar7tCWd6LMubHexZjFfhpgLDNIaHXyfBxeGjXl9ceBwbn/ikUCx0CgYEAx0zy7icpfB6ZaUGAiwUHl2oNdcSgBJea0pztauTldgHT3NWfIfBEXvnfJSW86GGjU81NOh37Vz9Vi1BdlVnDN+SG7NCwUSngyrWw2Ej3QZNIjDdS+G9uLqOOKGDvKmhgu2GJU5i7rUmvY9ran13pnnwmnWI5mHL+2NWCyvuNq9MCgYAZDXK+2/ZvM4GlV6fxDwdWhxj0sIcMWj3ot1+ai9oZm9tZ1/gc3EsTvAhGXYTCROXm+BPO+uF2+MyozRWu6qOYuE5v2znww8FQc2qLt04mOLjXnEEgn1e76AK3o4L2EiR+W+jKuLAC+B3s2CacSE1+WrO9B5cfFhh7FFmtr4G5lQKBgHFP6arHr0l3aEe0yy2/PVK0JFT55vTVcVwfhsjIvUF7xoX/GsvD/Et3i4xmSWJh6OeDiU3qr/Up+CwOFDcO4vRLRP8to6FxyvHVnWdLDPFGmO/HoK/JQv7XVMLWYgRddenziY1y//mFNGf0jWogjevisF249AAeGZEUy5k2rpSrAoGAWMRaAB/+/2LPCjdTpdGK7/iLO90f8ifRIsZhHcthNoQkJRNNoprgAol5kOG/OPcn8HEHTxdZ3AaOdeXyorCQsaLdcFy9oMLEPMfV2Iho38GMYnFZ4oM+qZUtt/StDdlYbPKHxzsRHwtX0X7ph0cRDkqzC9bO4QXrwrDzsnNV4Ic=',
    'key_version' => 2,
];

// 模拟请求参数
$startTime = date('Y-m-d\TH:i:sP');
$endTime = date('Y-m-d\TH:i:sP');
$page = 1;
$pageSize = 10;

$body = [
    "startTime" => $startTime,
    "endTime" => $endTime,
    "transactionTypeList" => [],
    "currencyList" => [],
    "balanceTypes" => ["NORMAL_BALANCE"],
    "pageSize" => $pageSize,
    "pageNumber" => $page,
];

$requestTime = date('Y-m-d\TH:i:sP');
$uri = '/amsin/api/v1/business/account/inquiryStatementList';
$clientId = $config['client_id'];
$privateKeyStr = $config['private_key'];

// 生成签名
echo "=== 生成修复后的签名 ===\n";
$signature = generateOfficialSignature($body, $requestTime, $privateKeyStr, $clientId, $uri);
echo "修复后的签名: " . $signature . "\n";

// 显示签名内容以便调试
echo "\n=== 签名内容 ===\n";
$reqBody = json_encode($body, JSON_UNESCAPED_SLASHES | JSON_UNESCAPED_UNICODE);
$httpMethod = "POST";
$signContent = $httpMethod . " " . $uri . "\n" . $clientId . "." . $requestTime . "." . $reqBody;
echo "签名内容:\n" . $signContent . "\n";
?>