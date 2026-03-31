<?php

declare(strict_types=1);

require_once __DIR__ . '/../config/database.php';

class AdminOrder
{
    private PDO $db;

    public function __construct()
    {
        $this->db = (new Database())->getConnection();
    }

    public function all(): array
    {
        $stmt = $this->db->query("SELECT * FROM orders ORDER BY created_at DESC");
        return $stmt->fetchAll();
    }

    public function updateStatus(int $id, string $status): bool
    {
        $allowed = ['pending', 'confirmed', 'shipped', 'delivered'];
        if (!in_array($status, $allowed, true)) {
            return false;
        }
        $stmt = $this->db->prepare("UPDATE orders SET status = :status WHERE id = :id");
        return $stmt->execute([
            'id' => $id,
            'status' => $status,
        ]);
    }

    public function analytics(): array
    {
        $totalOrders = (int) $this->db->query("SELECT COUNT(*) AS c FROM orders")->fetch()['c'];
        $totalRevenue = (float) $this->db->query("SELECT COALESCE(SUM(total), 0) AS s FROM orders")->fetch()['s'];
        $pendingOrders = (int) $this->db->query("SELECT COUNT(*) AS c FROM orders WHERE status = 'pending'")->fetch()['c'];
        $lowStockProducts = (int) $this->db->query("SELECT COUNT(*) AS c FROM products WHERE stock <= 5")->fetch()['c'];

        return [
            'total_orders' => $totalOrders,
            'total_revenue' => $totalRevenue,
            'pending_orders' => $pendingOrders,
            'low_stock_products' => $lowStockProducts,
        ];
    }
}
