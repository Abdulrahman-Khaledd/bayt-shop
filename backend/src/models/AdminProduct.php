<?php

declare(strict_types=1);

require_once __DIR__ . '/../config/database.php';

class AdminProduct
{
    private PDO $db;

    public function __construct()
    {
        $this->db = (new Database())->getConnection();
    }

    public function all(): array
    {
        $stmt = $this->db->query("SELECT * FROM products ORDER BY created_at DESC");
        return $stmt->fetchAll();
    }

    public function create(array $data): int
    {
        $stmt = $this->db->prepare(
            "INSERT INTO products (name, slug, description, price, image_url, material, color, dimensions, stock, featured)
             VALUES (:name, :slug, :description, :price, :image_url, :material, :color, :dimensions, :stock, :featured)"
        );
        $stmt->execute([
            'name' => $data['name'],
            'slug' => $data['slug'],
            'description' => $data['description'],
            'price' => (float) $data['price'],
            'image_url' => $data['image_url'],
            'material' => $data['material'] ?? null,
            'color' => $data['color'] ?? null,
            'dimensions' => $data['dimensions'] ?? null,
            'stock' => (int) $data['stock'],
            'featured' => !empty($data['featured']) ? 1 : 0,
        ]);
        return (int) $this->db->lastInsertId();
    }

    public function update(int $id, array $data): bool
    {
        $stmt = $this->db->prepare(
            "UPDATE products
             SET name = :name, slug = :slug, description = :description, price = :price, image_url = :image_url,
                 material = :material, color = :color, dimensions = :dimensions, stock = :stock, featured = :featured
             WHERE id = :id"
        );
        return $stmt->execute([
            'id' => $id,
            'name' => $data['name'],
            'slug' => $data['slug'],
            'description' => $data['description'],
            'price' => (float) $data['price'],
            'image_url' => $data['image_url'],
            'material' => $data['material'] ?? null,
            'color' => $data['color'] ?? null,
            'dimensions' => $data['dimensions'] ?? null,
            'stock' => (int) $data['stock'],
            'featured' => !empty($data['featured']) ? 1 : 0,
        ]);
    }

    public function delete(int $id): bool
    {
        $stmt = $this->db->prepare("DELETE FROM products WHERE id = :id");
        return $stmt->execute(['id' => $id]);
    }
}
