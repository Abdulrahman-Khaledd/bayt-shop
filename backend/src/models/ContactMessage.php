<?php

declare(strict_types=1);

require_once __DIR__ . '/../config/database.php';

class ContactMessage
{
    private PDO $db;

    public function __construct()
    {
        $this->db = (new Database())->getConnection();
    }

    public function create(array $payload): int
    {
        $stmt = $this->db->prepare(
            "INSERT INTO contact_messages (name, email, phone, message) VALUES (:name, :email, :phone, :message)"
        );
        $stmt->execute([
            'name' => $payload['name'],
            'email' => $payload['email'],
            'phone' => $payload['phone'] ?? null,
            'message' => $payload['message'],
        ]);
        return (int) $this->db->lastInsertId();
    }

    public function all(): array
    {
        $stmt = $this->db->query("SELECT * FROM contact_messages ORDER BY created_at DESC");
        return $stmt->fetchAll();
    }

    public function updateStatus(int $id, string $status): bool
    {
        $allowed = ['new', 'in_progress', 'resolved'];
        if (!in_array($status, $allowed, true)) {
            return false;
        }
        $stmt = $this->db->prepare("UPDATE contact_messages SET status = :status WHERE id = :id");
        return $stmt->execute([
            'id' => $id,
            'status' => $status,
        ]);
    }
}
