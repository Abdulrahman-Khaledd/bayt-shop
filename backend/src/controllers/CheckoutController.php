<?php

declare(strict_types=1);

require_once __DIR__ . '/../core/Request.php';
require_once __DIR__ . '/../core/Response.php';
require_once __DIR__ . '/../models/Order.php';

class CheckoutController
{
    private Order $orderModel;

    public function __construct()
    {
        $this->orderModel = new Order();
    }

    public function placeOrder(): void
    {
        $payload = Request::json();
        $customer = $payload['customer'] ?? [];
        $items = $payload['items'] ?? [];

        $requiredFields = ['name', 'email', 'phone', 'address'];
        foreach ($requiredFields as $field) {
            if (empty($customer[$field])) {
                Response::json([
                    'success' => false,
                    'message' => "Missing customer field: {$field}",
                ], 422);
                return;
            }
        }

        if (!is_array($items) || count($items) === 0) {
            Response::json([
                'success' => false,
                'message' => 'Cart is empty',
            ], 422);
            return;
        }

        $subtotal = 0.0;
        foreach ($items as $item) {
            if (!isset($item['id'], $item['name'], $item['price'], $item['quantity'])) {
                Response::json(['success' => false, 'message' => 'Invalid order item data'], 422);
                return;
            }
            $subtotal += (float) $item['price'] * (int) $item['quantity'];
        }

        $shippingFee = $subtotal >= 1000 ? 0.0 : 45.0;
        $total = $subtotal + $shippingFee;

        try {
            $orderId = $this->orderModel->create($customer, $items, $subtotal, $shippingFee, $total);
            Response::json([
                'success' => true,
                'message' => 'Order placed successfully',
                'data' => [
                    'order_id' => $orderId,
                    'subtotal' => $subtotal,
                    'shipping_fee' => $shippingFee,
                    'total' => $total,
                ],
            ], 201);
        } catch (Throwable $e) {
            Response::json([
                'success' => false,
                'message' => 'Unable to place order',
                'error' => $e->getMessage(),
            ], 500);
        }
    }
}
