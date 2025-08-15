-- Sample data for testing (optional)
-- This will be loaded when the application starts

INSERT INTO products (name, description, price, type, created_at, updated_at) VALUES
('Laptop Gaming ROG', 'Laptop gaming cao cấp với RTX 4060, Intel i7 Gen 13', 25000000.00, 'hot', NOW(), NOW()),
('iPhone 15 Pro Max', 'Điện thoại iPhone mới nhất với chip A17 Pro', 32000000.00, 'hot', NOW(), NOW()),
('MacBook Air M3', 'Laptop Apple mỏng nhẹ với chip M3 mạnh mẽ', 28000000.00, 'banchay', NOW(), NOW()),
('Samsung Galaxy S24 Ultra', 'Flagship Android với S Pen và camera 200MP', 30000000.00, 'banchay', NOW(), NOW()),
('iPad Pro 12.9 inch', 'Máy tính bảng chuyên nghiệp cho sáng tạo', 22000000.00, 'moive', NOW(), NOW()),
('AirPods Pro 2', 'Tai nghe không dây chống ồn chủ động', 6500000.00, 'moive', NOW(), NOW()),
('Dell XPS 13', 'Ultrabook cao cấp cho doanh nhân', 24000000.00, 'hot', NOW(), NOW()),
('Sony WH-1000XM5', 'Tai nghe chống ồn hàng đầu thế giới', 8500000.00, 'banchay', NOW(), NOW());

-- Sample images (using placeholder URLs for demo)
INSERT INTO images (product_id, image_url, position) VALUES
(1, 'https://via.placeholder.com/400x300?text=Laptop+Gaming+ROG+1', 0),
(1, 'https://via.placeholder.com/400x300?text=Laptop+Gaming+ROG+2', 1),
(2, 'https://via.placeholder.com/400x300?text=iPhone+15+Pro+Max+1', 0),
(2, 'https://via.placeholder.com/400x300?text=iPhone+15+Pro+Max+2', 1),
(3, 'https://via.placeholder.com/400x300?text=MacBook+Air+M3+1', 0),
(4, 'https://via.placeholder.com/400x300?text=Samsung+Galaxy+S24+1', 0),
(5, 'https://via.placeholder.com/400x300?text=iPad+Pro+1', 0),
(6, 'https://via.placeholder.com/400x300?text=AirPods+Pro+2+1', 0),
(7, 'https://via.placeholder.com/400x300?text=Dell+XPS+13+1', 0),
(8, 'https://via.placeholder.com/400x300?text=Sony+WH-1000XM5+1', 0);
