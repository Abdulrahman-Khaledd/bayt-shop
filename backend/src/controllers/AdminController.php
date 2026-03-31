<?php

declare(strict_types=1);

require_once __DIR__ . '/../core/Request.php';
require_once __DIR__ . '/../core/Response.php';
require_once __DIR__ . '/../core/AdminGuard.php';
require_once __DIR__ . '/../models/AdminProduct.php';
require_once __DIR__ . '/../models/AdminOrder.php';
require_once __DIR__ . '/../models/ContactMessage.php';

class AdminController
{
    private AdminProduct $productModel;
    private AdminOrder $orderModel;
    private ContactMessage $messageModel;

    public function __construct()
    {
        $this->productModel = new AdminProduct();
        $this->orderModel = new AdminOrder();
        $this->messageModel = new ContactMessage();
    }

    public function analytics(): void
    {
        if (!AdminGuard::requireAuth()) {
            return;
        }
        Response::json(['success' => true, 'data' => $this->orderModel->analytics()]);
    }

    public function products(): void
    {
        if (!AdminGuard::requireAuth()) {
            return;
        }
        Response::json(['success' => true, 'data' => $this->productModel->all()]);
    }

    public function createProduct(): void
    {
        if (!AdminGuard::requireAuth()) {
            return;
        }
        $payload = Request::json();
        $required = ['name', 'slug', 'description', 'price', 'image_url', 'stock'];
        foreach ($required as $field) {
            if (!isset($payload[$field]) || trim((string) $payload[$field]) === '') {
                Response::json(['success' => false, 'message' => "Missing field: {$field}"], 422);
                return;
            }
        }
        $id = $this->productModel->create($payload);
        Response::json(['success' => true, 'data' => ['id' => $id]], 201);
    }

    public function updateProduct(int $id): void
    {
        if (!AdminGuard::requireAuth()) {
            return;
        }
        $payload = Request::json();
        $ok = $this->productModel->update($id, $payload);
        Response::json(['success' => $ok]);
    }

    public function deleteProduct(int $id): void
    {
        if (!AdminGuard::requireAuth()) {
            return;
        }
        $ok = $this->productModel->delete($id);
        Response::json(['success' => $ok]);
    }

    public function orders(): void
    {
        if (!AdminGuard::requireAuth()) {
            return;
        }
        Response::json(['success' => true, 'data' => $this->orderModel->all()]);
    }

    public function updateOrderStatus(int $id): void
    {
        if (!AdminGuard::requireAuth()) {
            return;
        }
        $status = (string) (Request::json()['status'] ?? '');
        $ok = $this->orderModel->updateStatus($id, $status);
        if (!$ok) {
            Response::json(['success' => false, 'message' => 'Invalid status or order'], 422);
            return;
        }
        Response::json(['success' => true]);
    }

    public function messages(): void
    {
        if (!AdminGuard::requireAuth()) {
            return;
        }
        Response::json(['success' => true, 'data' => $this->messageModel->all()]);
    }

    public function updateMessageStatus(int $id): void
    {
        if (!AdminGuard::requireAuth()) {
            return;
        }
        $status = (string) (Request::json()['status'] ?? '');
        $ok = $this->messageModel->updateStatus($id, $status);
        if (!$ok) {
            Response::json(['success' => false, 'message' => 'Invalid status or message'], 422);
            return;
        }
        Response::json(['success' => true]);
    }
}
