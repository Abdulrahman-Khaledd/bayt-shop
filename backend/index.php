<?php

declare(strict_types=1);

if (
    isset($_SERVER['HTTP_X_CART_ID']) &&
    $_SERVER['HTTP_X_CART_ID'] !== '' &&
    (!isset($_SERVER['REQUEST_URI']) || strpos((string) $_SERVER['REQUEST_URI'], '/api/admin') !== 0)
) {
    $rawCartId = (string) $_SERVER['HTTP_X_CART_ID'];
    $safeCartId = preg_replace('/[^a-zA-Z0-9_-]/', '', $rawCartId);
    if ($safeCartId !== '') {
        session_id($safeCartId);
    }
}

header('Content-Type: application/json');
if (isset($_SERVER['HTTP_ORIGIN']) && $_SERVER['HTTP_ORIGIN'] !== '') {
    header('Access-Control-Allow-Origin: ' . $_SERVER['HTTP_ORIGIN']);
} else {
    header('Access-Control-Allow-Origin: *');
}
header('Vary: Origin');
header('Access-Control-Allow-Credentials: true');
header('Access-Control-Allow-Methods: GET, POST, PUT, PATCH, DELETE, OPTIONS');
header('Access-Control-Allow-Headers: Content-Type, Authorization, X-Cart-Id');

session_start();

if ($_SERVER['REQUEST_METHOD'] === 'OPTIONS') {
    http_response_code(204);
    exit;
}

require_once __DIR__ . '/src/routes/api.php';
