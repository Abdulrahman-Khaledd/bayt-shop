<?php

declare(strict_types=1);

require_once __DIR__ . '/../config/database.php';

class Order
{
    private PDO $db;

    public function __construct()
    {
        $this->db = (new Database())->getConnection();
    }

    public function create(array $customer, array $items, float $subtotal, float $shippingFee, float $total): int
    {
        $this->db->beginTransaction();

        try {
            $orderStmt = $this->db->prepare(
                "INSERT INTO orders (customer_name, customer_email, customer_phone, shipping_address, notes, subtotal, shipping_fee, total)
                 VALUES (:customer_name, :customer_email, :customer_phone, :shipping_address, :notes, :subtotal, :shipping_fee, :total)"
            );

            $orderStmt->execute([
                'customer_name' => $customer['name'],
                'customer_email' => $customer['email'],
                'customer_phone' => $customer['phone'],
                'shipping_address' => $customer['address'],
                'notes' => $customer['notes'] ?? null,
                'subtotal' => $subtotal,
                'shipping_fee' => $shippingFee,
                'total' => $total,
            ]);

            $orderId = (int) $this->db->lastInsertId();

            $itemStmt = $this->db->prepare(
                "INSERT INTO order_items (order_id, product_id, product_name, product_price, quantity, line_total)
                 VALUES (:order_id, :product_id, :product_name, :product_price, :quantity, :line_total)"
            );

            foreach ($items as $item) {
                $lineTotal = (float) $item['price'] * (int) $item['quantity'];
                $itemStmt->execute([
                    'order_id' => $orderId,
                    'product_id' => (int) $item['id'],
                    'product_name' => $item['name'],
                    'product_price' => (float) $item['price'],
                    'quantity' => (int) $item['quantity'],
                    'line_total' => $lineTotal,
                ]);
            }

            $this->db->commit();
            return $orderId;
        } catch (Throwable $e) {
            $this->db->rollBack();
            throw $e;
        }
    }
}
