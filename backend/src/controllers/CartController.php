<?php

declare(strict_types=1);

require_once __DIR__ . '/../core/Request.php';
require_once __DIR__ . '/../core/Response.php';

class CartController
{
    private function getCart(): array
    {
        if (!isset($_SESSION['cart']) || !is_array($_SESSION['cart'])) {
            $_SESSION['cart'] = [];
        }
        return $_SESSION['cart'];
    }

    private function setCart(array $cart): void
    {
        $_SESSION['cart'] = $cart;
    }

    public function index(): void
    {
        $cart = $this->getCart();
        Response::json([
            'success' => true,
            'data' => array_values($cart),
        ]);
    }

    public function add(): void
    {
        $payload = Request::json();

        if (!isset($payload['id'], $payload['name'], $payload['price'])) {
            Response::json(['success' => false, 'message' => 'Invalid cart payload'], 422);
            return;
        }

        $id = (int) $payload['id'];
        $quantity = max(1, (int) ($payload['quantity'] ?? 1));

        $cart = $this->getCart();

        if (isset($cart[$id])) {
            $cart[$id]['quantity'] += $quantity;
        } else {
            $cart[$id] = [
                'id' => $id,
                'name' => (string) $payload['name'],
                'price' => (float) $payload['price'],
                'image_url' => (string) ($payload['image_url'] ?? ''),
                'quantity' => $quantity,
            ];
        }

        $this->setCart($cart);
        Response::json(['success' => true, 'data' => array_values($cart)], 201);
    }

    public function update(): void
    {
        $payload = Request::json();
        $id = (int) ($payload['id'] ?? 0);
        $quantity = (int) ($payload['quantity'] ?? 0);

        $cart = $this->getCart();

        if ($id <= 0 || !isset($cart[$id])) {
            Response::json(['success' => false, 'message' => 'Cart item not found'], 404);
            return;
        }

        if ($quantity <= 0) {
            unset($cart[$id]);
        } else {
            $cart[$id]['quantity'] = $quantity;
        }

        $this->setCart($cart);
        Response::json(['success' => true, 'data' => array_values($cart)]);
    }

    public function remove(): void
    {
        $payload = Request::json();
        $id = (int) ($payload['id'] ?? 0);

        $cart = $this->getCart();

        if ($id <= 0 || !isset($cart[$id])) {
            Response::json(['success' => false, 'message' => 'Cart item not found'], 404);
            return;
        }

        unset($cart[$id]);
        $this->setCart($cart);
        Response::json(['success' => true, 'data' => array_values($cart)]);
    }
}
