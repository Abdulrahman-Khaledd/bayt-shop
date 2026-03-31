<?php

declare(strict_types=1);

require_once __DIR__ . '/../models/Product.php';
require_once __DIR__ . '/../core/Response.php';

class ProductController
{
    private Product $productModel;

    public function __construct()
    {
        $this->productModel = new Product();
    }

    public function index(): void
    {
        $products = $this->productModel->all();
        Response::json([
            'success' => true,
            'data' => $products,
        ]);
    }

    public function show(int $id): void
    {
        $product = $this->productModel->findById($id);

        if (!$product) {
            Response::json([
                'success' => false,
                'message' => 'Product not found',
            ], 404);
            return;
        }

        Response::json([
            'success' => true,
            'data' => $product,
        ]);
    }
}
