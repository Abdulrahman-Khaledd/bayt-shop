CREATE DATABASE IF NOT EXISTS bayt_shop CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;
USE bayt_shop;

CREATE TABLE IF NOT EXISTS products (
    id INT AUTO_INCREMENT PRIMARY KEY,
    name VARCHAR(150) NOT NULL,
    slug VARCHAR(180) NOT NULL UNIQUE,
    description TEXT NOT NULL,
    price DECIMAL(10,2) NOT NULL CHECK (price >= 0),
    image_url VARCHAR(255) NOT NULL,
    material VARCHAR(100) DEFAULT NULL,
    color VARCHAR(80) DEFAULT NULL,
    dimensions VARCHAR(120) DEFAULT NULL,
    stock INT NOT NULL DEFAULT 0 CHECK (stock >= 0),
    featured TINYINT(1) NOT NULL DEFAULT 0,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP
);

CREATE TABLE IF NOT EXISTS orders (
    id INT AUTO_INCREMENT PRIMARY KEY,
    customer_name VARCHAR(120) NOT NULL,
    customer_email VARCHAR(180) NOT NULL,
    customer_phone VARCHAR(40) NOT NULL,
    shipping_address TEXT NOT NULL,
    notes TEXT DEFAULT NULL,
    subtotal DECIMAL(10,2) NOT NULL CHECK (subtotal >= 0),
    shipping_fee DECIMAL(10,2) NOT NULL DEFAULT 0 CHECK (shipping_fee >= 0),
    total DECIMAL(10,2) NOT NULL CHECK (total >= 0),
    status ENUM('pending', 'confirmed', 'shipped', 'delivered') NOT NULL DEFAULT 'pending',
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

CREATE TABLE IF NOT EXISTS order_items (
    id INT AUTO_INCREMENT PRIMARY KEY,
    order_id INT NOT NULL,
    product_id INT NOT NULL,
    product_name VARCHAR(150) NOT NULL,
    product_price DECIMAL(10,2) NOT NULL CHECK (product_price >= 0),
    quantity INT NOT NULL CHECK (quantity > 0),
    line_total DECIMAL(10,2) NOT NULL CHECK (line_total >= 0),
    CONSTRAINT fk_order_items_order FOREIGN KEY (order_id) REFERENCES orders(id) ON DELETE CASCADE,
    CONSTRAINT fk_order_items_product FOREIGN KEY (product_id) REFERENCES products(id)
);

CREATE TABLE IF NOT EXISTS admin_users (
    id INT AUTO_INCREMENT PRIMARY KEY,
    name VARCHAR(120) NOT NULL,
    email VARCHAR(180) NOT NULL UNIQUE,
    password_hash VARCHAR(255) NOT NULL,
    role ENUM('admin') NOT NULL DEFAULT 'admin',
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

CREATE TABLE IF NOT EXISTS contact_messages (
    id INT AUTO_INCREMENT PRIMARY KEY,
    name VARCHAR(120) NOT NULL,
    email VARCHAR(180) NOT NULL,
    phone VARCHAR(40) DEFAULT NULL,
    message TEXT NOT NULL,
    status ENUM('new', 'in_progress', 'resolved') NOT NULL DEFAULT 'new',
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

INSERT INTO products (name, slug, description, price, image_url, material, color, dimensions, stock, featured)
VALUES
('Aurora Velvet Sofa', 'aurora-velvet-sofa', 'A modern 3-seat velvet sofa with deep cushions and a sculpted silhouette.', 1299.00, 'https://images.unsplash.com/photo-1555041469-a586c61ea9bc?auto=format&fit=crop&w=1200&q=80', 'Velvet, oak base', 'Emerald', '220 x 95 x 82 cm', 12, 1),
-- ('Noor Marble Coffee Table', 'noor-marble-coffee-table', 'Round premium coffee table with genuine marble top and brushed brass frame.', 649.00, 'https://images.unsplash.com/photo-1493666438817-866a91353ca9?auto=format&fit=crop&w=1200&q=80', 'Marble, brass', 'White / Gold', '90 x 90 x 42 cm', 20, 1),
('Safa Accent Chair', 'safa-accent-chair', 'Curved accent chair designed for statement corners and reading spaces.', 429.00, 'https://images.unsplash.com/photo-1505693416388-ac5ce068fe85?auto=format&fit=crop&w=1200&q=80', 'Boucle, wood', 'Ivory', '78 x 74 x 80 cm', 18, 1),
-- ('Rimal Dining Table', 'rimal-dining-table', 'Solid oak dining table with smooth chamfered edges and matte finish.', 899.00, 'https://images.unsplash.com/photo-1617104551722-3b2d51366473?auto=format&fit=crop&w=1200&q=80', 'Solid oak', 'Natural Oak', '180 x 90 x 76 cm', 10, 0),
('Layl Bed Frame', 'layl-bed-frame', 'Minimal upholstered king-size bed frame with integrated headboard.', 1499.00, 'https://images.unsplash.com/photo-1505693314120-0d443867891c?auto=format&fit=crop&w=1200&q=80', 'Linen, pine wood', 'Sand Beige', '200 x 210 x 110 cm', 8, 0),
('Misk Sideboard', 'misk-sideboard', 'Contemporary sideboard with soft-close storage and fluted detailing.', 999.00, 'https://images.unsplash.com/photo-1582582621959-48d27397dc69?auto=format&fit=crop&w=1200&q=80', 'Walnut veneer', 'Dark Walnut', '160 x 45 x 80 cm', 9, 0),
('Qamar Floor Lamp', 'qamar-floor-lamp', 'Slim luxury floor lamp with warm ambient tone and linen shade.', 289.00, 'https://images.unsplash.com/photo-1549187774-b4e9b0445b41?auto=format&fit=crop&w=1200&q=80', 'Metal, linen', 'Matte Black', '48 x 48 x 165 cm', 30, 0),
-- ('Waha TV Console', 'waha-tv-console', 'Low-profile media console with cable management and hidden compartments.', 749.00, 'https://images.unsplash.com/photo-1616594039964-3cf5d7147a3f?auto=format&fit=crop&w=1200&q=80', 'Engineered wood', 'Warm Taupe', '180 x 42 x 55 cm', 14, 0);

INSERT INTO admin_users (name, email, password_hash, role)
VALUES
('Bayt Admin', 'admin@baytshop.com', '$2y$10$qVIGjAqzfTWWq6aZMRJyZOmXwTPm6lIP7andvlZSMepRkGCnEpLiO', 'admin');
