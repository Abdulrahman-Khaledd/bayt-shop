<?php

declare(strict_types=1);

require_once __DIR__ . '/../config/database.php';

class Product
{
    private PDO $db;

    public function __construct()
    {
        $this->db = (new Database())->getConnection();
    }

    public function all(): array
    {
        $sql = "SELECT id, name, slug, description, price, image_url, material, color, dimensions, stock, featured
                FROM products
                ORDER BY created_at DESC";
        $stmt = $this->db->query($sql);
        return $stmt->fetchAll();
    }

    public function findById(int $id): ?array
    {
        $stmt = $this->db->prepare(
            "SELECT id, name, slug, description, price, image_url, material, color, dimensions, stock, featured
             FROM products WHERE id = :id LIMIT 1"
        );
        $stmt->execute(['id' => $id]);
        $product = $stmt->fetch();

        return $product ?: null;
    }
}
