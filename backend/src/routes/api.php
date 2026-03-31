<?php

declare(strict_types=1);

require_once __DIR__ . '/../controllers/ProductController.php';
require_once __DIR__ . '/../controllers/CartController.php';
require_once __DIR__ . '/../controllers/CheckoutController.php';
require_once __DIR__ . '/../controllers/ContactController.php';
require_once __DIR__ . '/../controllers/AdminAuthController.php';
require_once __DIR__ . '/../controllers/AdminController.php';
require_once __DIR__ . '/../core/Response.php';

$method = $_SERVER['REQUEST_METHOD'] ?? 'GET';
$uri = parse_url($_SERVER['REQUEST_URI'] ?? '/', PHP_URL_PATH);

if (!$uri) {
    Response::json(['success' => false, 'message' => 'Invalid URI'], 400);
    exit;
}

$normalizedPath = preg_replace('#^/index\.php#', '', $uri);
$path = rtrim($normalizedPath ?: '/', '/');
$path = $path === '' ? '/' : $path;

$productController = new ProductController();
$cartController = new CartController();
$checkoutController = new CheckoutController();
$contactController = new ContactController();
$adminAuthController = new AdminAuthController();
$adminController = new AdminController();

if ($method === 'GET' && $path === '/api/products') {
    $productController->index();
    exit;
}

if ($method === 'GET' && preg_match('#^/api/products/(\d+)$#', $path, $matches)) {
    $productController->show((int) $matches[1]);
    exit;
}

if ($method === 'GET' && $path === '/api/cart') {
    $cartController->index();
    exit;
}

if ($method === 'POST' && $path === '/api/cart/add') {
    $cartController->add();
    exit;
}

if ($method === 'POST' && $path === '/api/cart/update') {
    $cartController->update();
    exit;
}

if ($method === 'POST' && $path === '/api/cart/remove') {
    $cartController->remove();
    exit;
}

if ($method === 'POST' && $path === '/api/checkout') {
    $checkoutController->placeOrder();
    exit;
}

if ($method === 'POST' && $path === '/api/contact') {
    $contactController->submit();
    exit;
}

if ($method === 'POST' && $path === '/api/admin/login') {
    $adminAuthController->login();
    exit;
}

if ($method === 'POST' && $path === '/api/admin/logout') {
    $adminAuthController->logout();
    exit;
}

if ($method === 'GET' && $path === '/api/admin/me') {
    $adminAuthController->me();
    exit;
}

if ($method === 'GET' && $path === '/api/admin/analytics') {
    $adminController->analytics();
    exit;
}

if ($method === 'GET' && $path === '/api/admin/products') {
    $adminController->products();
    exit;
}

if ($method === 'POST' && $path === '/api/admin/products') {
    $adminController->createProduct();
    exit;
}

if ($method === 'PUT' && preg_match('#^/api/admin/products/(\d+)$#', $path, $matches)) {
    $adminController->updateProduct((int) $matches[1]);
    exit;
}

if ($method === 'DELETE' && preg_match('#^/api/admin/products/(\d+)$#', $path, $matches)) {
    $adminController->deleteProduct((int) $matches[1]);
    exit;
}

if ($method === 'GET' && $path === '/api/admin/orders') {
    $adminController->orders();
    exit;
}

if ($method === 'PATCH' && preg_match('#^/api/admin/orders/(\d+)/status$#', $path, $matches)) {
    $adminController->updateOrderStatus((int) $matches[1]);
    exit;
}

if ($method === 'GET' && $path === '/api/admin/messages') {
    $adminController->messages();
    exit;
}

if ($method === 'PATCH' && preg_match('#^/api/admin/messages/(\d+)/status$#', $path, $matches)) {
    $adminController->updateMessageStatus((int) $matches[1]);
    exit;
}

Response::json([
    'success' => false,
    'message' => 'Endpoint not found',
], 404);
