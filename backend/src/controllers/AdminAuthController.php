<?php

declare(strict_types=1);

require_once __DIR__ . '/../core/Request.php';
require_once __DIR__ . '/../core/Response.php';
require_once __DIR__ . '/../core/AdminGuard.php';
require_once __DIR__ . '/../models/AdminUser.php';

class AdminAuthController
{
    private AdminUser $adminUserModel;

    private function base64UrlEncode(string $value): string
    {
        return rtrim(strtr(base64_encode($value), '+/', '-_'), '=');
    }

    private function tokenSecret(): string
    {
        $envSecret = getenv('BAYT_ADMIN_TOKEN_SECRET');
        if (is_string($envSecret) && trim($envSecret) !== '') {
            return $envSecret;
        }
        return 'bayt-shop-admin-secret-change-me';
    }

    private function buildToken(int $adminId): string
    {
        $payload = [
            'uid' => $adminId,
            'exp' => time() + (24 * 60 * 60),
        ];
        $payloadPart = $this->base64UrlEncode(json_encode($payload));
        $signature = hash_hmac('sha256', $payloadPart, $this->tokenSecret());
        return $payloadPart . '.' . $signature;
    }

    public function __construct()
    {
        $this->adminUserModel = new AdminUser();
    }

    public function login(): void
    {
        $payload = Request::json();
        $email = trim((string) ($payload['email'] ?? ''));
        $password = (string) ($payload['password'] ?? '');

        if ($email === '' || $password === '') {
            Response::json(['success' => false, 'message' => 'Email and password are required'], 422);
            return;
        }

        $admin = $this->adminUserModel->findByEmail($email);
        if (!$admin || !password_verify($password, (string) $admin['password_hash'])) {
            Response::json(['success' => false, 'message' => 'Invalid admin credentials'], 401);
            return;
        }

        $_SESSION['admin_user_id'] = (int) $admin['id'];
        $token = $this->buildToken((int) $admin['id']);
        $_SESSION['admin_token'] = $token;

        Response::json([
            'success' => true,
            'data' => [
                'id' => (int) $admin['id'],
                'name' => $admin['name'],
                'email' => $admin['email'],
                'role' => $admin['role'],
                'token' => $token,
            ],
        ]);
    }

    public function logout(): void
    {
        unset($_SESSION['admin_user_id']);
        unset($_SESSION['admin_token']);
        Response::json(['success' => true, 'message' => 'Logged out']);
    }

    public function me(): void
    {
        if (!AdminGuard::requireAuth()) {
            return;
        }

        $admin = $this->adminUserModel->findById(AdminGuard::userId());
        if (!$admin) {
            unset($_SESSION['admin_user_id']);
            Response::json(['success' => false, 'message' => 'Unauthorized'], 401);
            return;
        }

        Response::json(['success' => true, 'data' => $admin]);
    }
}
