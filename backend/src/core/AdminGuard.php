<?php

declare(strict_types=1);

require_once __DIR__ . '/Response.php';

class AdminGuard
{
    private static function base64UrlDecode(string $value): string
    {
        $padding = strlen($value) % 4;
        if ($padding > 0) {
            $value .= str_repeat('=', 4 - $padding);
        }
        return (string) base64_decode(strtr($value, '-_', '+/'));
    }

    private static function secret(): string
    {
        $envSecret = getenv('BAYT_ADMIN_TOKEN_SECRET');
        if (is_string($envSecret) && trim($envSecret) !== '') {
            return $envSecret;
        }
        return 'bayt-shop-admin-secret-change-me';
    }

    private static function bearerToken(): string
    {
        $header = (string) ($_SERVER['HTTP_AUTHORIZATION'] ?? '');
        if (preg_match('/Bearer\s+(.+)$/i', $header, $matches)) {
            return trim((string) $matches[1]);
        }
        return '';
    }

    private static function verifyToken(string $token): int
    {
        if ($token === '' || strpos($token, '.') === false) {
            return 0;
        }

        [$payloadPart, $signaturePart] = explode('.', $token, 2);
        $expected = hash_hmac('sha256', $payloadPart, self::secret());
        if (!hash_equals($expected, $signaturePart)) {
            return 0;
        }

        $payloadJson = self::base64UrlDecode($payloadPart);
        $payload = json_decode($payloadJson, true);
        if (!is_array($payload)) {
            return 0;
        }

        $uid = (int) ($payload['uid'] ?? 0);
        $exp = (int) ($payload['exp'] ?? 0);
        if ($uid <= 0 || $exp <= time()) {
            return 0;
        }

        return $uid;
    }

    public static function userId(): int
    {
        $sessionUserId = (int) ($_SESSION['admin_user_id'] ?? 0);
        if ($sessionUserId > 0) {
            return $sessionUserId;
        }

        $tokenUserId = self::verifyToken(self::bearerToken());
        if ($tokenUserId > 0) {
            $_SESSION['admin_user_id'] = $tokenUserId;
        }

        return $tokenUserId;
    }

    public static function isAuthenticated(): bool
    {
        return self::userId() > 0;
    }

    public static function requireAuth(): bool
    {
        if (!self::isAuthenticated()) {
            Response::json([
                'success' => false,
                'message' => 'Unauthorized',
            ], 401);
            return false;
        }
        return true;
    }
}
