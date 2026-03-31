<?php

declare(strict_types=1);

require_once __DIR__ . '/../core/Request.php';
require_once __DIR__ . '/../core/Response.php';
require_once __DIR__ . '/../models/ContactMessage.php';

class ContactController
{
    private ContactMessage $messageModel;

    public function __construct()
    {
        $this->messageModel = new ContactMessage();
    }

    public function submit(): void
    {
        $payload = Request::json();
        $required = ['name', 'email', 'message'];
        foreach ($required as $field) {
            if (!isset($payload[$field]) || trim((string) $payload[$field]) === '') {
                Response::json(['success' => false, 'message' => "Missing field: {$field}"], 422);
                return;
            }
        }
        $id = $this->messageModel->create($payload);
        Response::json(['success' => true, 'data' => ['id' => $id]], 201);
    }
}
