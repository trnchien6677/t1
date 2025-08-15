# Product Management Website - Frontend

Giao diện người dùng cho website quản lý sản phẩm được xây dựng với HTML5, CSS3, JavaScript và Bootstrap 5.

## 🚀 Tính năng

### Trang chủ (index.html)
- Hiển thị sản phẩm theo danh mục (Hot, Bán chạy, Mới về)
- Tìm kiếm sản phẩm theo tên
- Lọc sản phẩm theo loại
- Sắp xếp sản phẩm (giá, ngày tạo)
- Tải thêm sản phẩm (pagination)
- Giao diện responsive

### Trang chi tiết sản phẩm (product.html)
- Hiển thị thông tin chi tiết sản phẩm
- Carousel hình ảnh với thumbnail
- Breadcrumb navigation
- Sản phẩm liên quan
- Chia sẻ sản phẩm

### Trang quản trị (admin.html)
- Đăng nhập admin (admin/admin123)
- Dashboard thống kê
- Quản lý sản phẩm (CRUD)
- Upload hình ảnh
- Tìm kiếm và lọc sản phẩm

## 📁 Cấu trúc thư mục

```
frontend/
├── index.html              # Trang chủ
├── product.html            # Trang chi tiết sản phẩm
├── admin.html              # Trang quản trị
├── css/
│   └── styles.css          # CSS tùy chỉnh
├── js/
│   ├── api.js              # API utilities
│   ├── home.js             # Logic trang chủ
│   ├── product-detail.js   # Logic trang chi tiết
│   └── admin.js            # Logic trang quản trị
└── README.md               # Tài liệu này
```

## 🛠️ Công nghệ sử dụng

- **HTML5** - Cấu trúc trang web
- **CSS3** - Styling và animations
- **JavaScript (ES6+)** - Logic frontend
- **Bootstrap 5** - UI framework
- **Bootstrap Icons** - Icon set
- **Fetch API** - HTTP requests

## ⚙️ Cài đặt và chạy

### 1. Chuẩn bị
```bash
# Clone repository hoặc download source code
cd frontend/
```

### 2. Cấu hình API
Mở file `js/api.js` và cập nhật URL backend:

```javascript
const API_BASE_URL = 'http://localhost:8080/api'; // Thay đổi URL này
```

### 3. Chạy local
Có thể sử dụng một trong các cách sau:

#### Sử dụng Live Server (VS Code)
1. Cài đặt extension "Live Server" trong VS Code
2. Right-click vào `index.html` → "Open with Live Server"

#### Sử dụng Python HTTP Server
```bash
# Python 3
python -m http.server 3000

# Python 2
python -m SimpleHTTPServer 3000
```

#### Sử dụng Node.js http-server
```bash
npx http-server -p 3000
```

Truy cập: `http://localhost:3000`

## 🌐 Triển khai

### Netlify
1. Đăng ký tài khoản tại [netlify.com](https://netlify.com)
2. Kéo thả thư mục `frontend/` vào Netlify Dashboard
3. Hoặc kết nối với Git repository

### Vercel
1. Cài đặt Vercel CLI: `npm i -g vercel`
2. Chạy lệnh: `vercel`
3. Làm theo hướng dẫn

### GitHub Pages
1. Push code lên GitHub repository
2. Vào Settings → Pages
3. Chọn source branch và thư mục

### Cấu hình sau khi deploy
Sau khi deploy, cập nhật `API_BASE_URL` trong `js/api.js` với URL backend thực tế:

```javascript
const API_BASE_URL = 'https://your-backend-domain.com/api';
```

## 🔧 Cấu hình

### Environment Variables
Không cần environment variables cho frontend. Chỉ cần cập nhật URL trong `api.js`.

### CORS
Đảm bảo backend đã cấu hình CORS cho domain frontend:

```properties
# Backend application.properties
cors.allowed.origins=https://your-frontend-domain.com
```

## 📱 Responsive Design

Website được thiết kế responsive cho các thiết bị:
- **Desktop**: ≥ 1200px
- **Tablet**: 768px - 1199px
- **Mobile**: < 768px

## 🎨 Customization

### Thay đổi màu sắc
Chỉnh sửa CSS variables trong `css/styles.css`:

```css
:root {
    --primary-color: #007bff;
    --secondary-color: #6c757d;
    --success-color: #28a745;
    --danger-color: #dc3545;
}
```

### Thêm tính năng mới
1. Thêm HTML structure
2. Thêm CSS styling
3. Thêm JavaScript logic
4. Cập nhật API calls nếu cần

## 🔐 Bảo mật

### Admin Authentication
- Username: `admin`
- Password: `admin123`
- JWT token được lưu trong localStorage
- Auto logout khi token hết hạn

### Best Practices
- Không hardcode sensitive data
- Validate input trước khi gửi API
- Handle errors gracefully
- Sanitize HTML content

## 🐛 Troubleshooting

### Lỗi CORS
```
Access to fetch at 'http://localhost:8080/api' from origin 'http://localhost:3000' has been blocked by CORS policy
```

**Giải pháp**: Đảm bảo backend đã cấu hình CORS đúng.

### Lỗi 404 Not Found
```
GET http://localhost:8080/api/products 404 (Not Found)
```

**Giải pháp**: 
1. Kiểm tra backend đã chạy chưa
2. Kiểm tra URL trong `api.js`

### Hình ảnh không hiển thị
**Giải pháp**:
1. Kiểm tra Firebase Storage configuration
2. Kiểm tra URL hình ảnh có đúng không
3. Kiểm tra CORS của Firebase Storage

### Admin không đăng nhập được
**Giải pháp**:
1. Kiểm tra username/password
2. Kiểm tra backend auth endpoint
3. Xem console log để debug

## 📊 Performance

### Optimization Tips
- Sử dụng lazy loading cho hình ảnh
- Minify CSS/JS cho production
- Optimize hình ảnh (WebP format)
- Enable gzip compression
- Use CDN cho static assets

### Monitoring
- Google Analytics
- Google PageSpeed Insights
- Lighthouse audit

## 🤝 Contributing

1. Fork repository
2. Tạo feature branch
3. Commit changes
4. Push to branch
5. Create Pull Request

## 📄 License

MIT License - xem file LICENSE để biết thêm chi tiết.

## 📞 Support

Nếu gặp vấn đề, vui lòng:
1. Kiểm tra phần Troubleshooting
2. Xem console log để debug
3. Tạo issue trên GitHub

---

**Lưu ý**: Đây là demo project cho mục đích học tập. Không sử dụng cho production mà không có security review.
