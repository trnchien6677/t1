# Product Management Backend

Spring Boot REST API for product management system with JWT authentication and Firebase Storage integration.

## Features

- **Product Management**: CRUD operations for products
- **Image Upload**: Firebase Storage integration for product images
- **Authentication**: JWT-based admin authentication
- **Database**: PostgreSQL with JPA/Hibernate
- **Security**: Spring Security with role-based access control
- **CORS**: Configurable cross-origin resource sharing
- **Documentation**: REST API endpoints

## Tech Stack

- Java 17
- Spring Boot 3.2.0
- Spring Security
- Spring Data JPA
- PostgreSQL
- Firebase Admin SDK
- JWT (JSON Web Tokens)
- Maven

## Quick Start

### Prerequisites

- Java 17+
- PostgreSQL database
- Firebase project (optional for local development)

### Local Development

1. **Clone and setup**:
```bash
cd backend
./mvnw clean install
```

2. **Database setup**:
```bash
# Create PostgreSQL database
createdb shopdb
```

3. **Environment variables**:
```bash
export SPRING_DATASOURCE_URL=jdbc:postgresql://localhost:5432/shopdb
export SPRING_DATASOURCE_USERNAME=postgres
export SPRING_DATASOURCE_PASSWORD=your_password
export JWT_SECRET=your_jwt_secret_32_chars_minimum
export FIREBASE_PROJECT_ID=your-firebase-project
export FIREBASE_BUCKET=your-firebase-bucket
export FIREBASE_CRED_BASE64=base64_encoded_service_account_json
```

4. **Run application**:
```bash
./mvnw spring-boot:run
```

The API will be available at `http://localhost:8080`

## API Endpoints

### Authentication

| Method | Endpoint | Description |
|--------|----------|-------------|
| POST | `/api/auth/login` | Admin login |

**Login Request**:
```json
{
  "username": "admin",
  "password": "admin123"
}
```

**Login Response**:
```json
{
  "token": "jwt_token_here",
  "username": "admin",
  "authorities": ["ROLE_ADMIN"]
}
```

### Products (Public)

| Method | Endpoint | Description |
|--------|----------|-------------|
| GET | `/api/products` | Get products list |
| GET | `/api/products/{id}` | Get product details |

**Query Parameters for GET /api/products**:
- `type`: Filter by type (hot, banchay, moive)
- `sort`: Sort by field (price:asc, price:desc, created_at:desc)
- `search`: Search by product name
- `limit`: Items per page (default: 8)
- `offset`: Pagination offset (default: 0)

### Products (Admin Only)

| Method | Endpoint | Description | Auth Required |
|--------|----------|-------------|---------------|
| POST | `/api/products` | Create product | ✅ |
| PUT | `/api/products/{id}` | Update product | ✅ |
| DELETE | `/api/products/{id}` | Delete product | ✅ |
| POST | `/api/products/{id}/images` | Upload images | ✅ |

**Create/Update Product Request**:
```json
{
  "name": "Product Name",
  "description": "Product description",
  "price": 1000000.00,
  "type": "hot",
  "images": ["url1", "url2"]
}
```

## Authentication

All admin endpoints require JWT token in Authorization header:
```
Authorization: Bearer your_jwt_token_here
```

Default admin credentials:
- Username: `admin`
- Password: `admin123`

## Deployment

### Render.com

1. **Create Web Service**:
   - Connect GitHub repository
   - Build Command: `./mvnw clean package -DskipTests`
   - Start Command: `java -jar target/*.jar`

2. **Environment Variables**:
```
SPRING_DATASOURCE_URL=jdbc:postgresql://host:port/dbname
SPRING_DATASOURCE_USERNAME=username
SPRING_DATASOURCE_PASSWORD=password
SPRING_JPA_HIBERNATE_DDL_AUTO=update
JWT_SECRET=your_production_secret_32_chars_minimum
FIREBASE_PROJECT_ID=your-firebase-project
FIREBASE_BUCKET=your-firebase-bucket
FIREBASE_CRED_BASE64=base64_encoded_service_account_json
CORS_ALLOWED_ORIGINS=https://yourfrontend.netlify.app
```

3. **Database**:
   - Create PostgreSQL service on Render
   - Copy connection details to environment variables

### Railway.app

Similar setup with Railway's PostgreSQL plugin and environment variables.

## Firebase Setup

1. Create Firebase project
2. Enable Storage
3. Create service account
4. Download service account JSON
5. Convert to base64: `base64 -i serviceAccount.json`
6. Set `FIREBASE_CRED_BASE64` environment variable

## Testing

```bash
# Run tests
./mvnw test

# Test API endpoints
curl -X GET http://localhost:8080/api/products

# Login
curl -X POST http://localhost:8080/api/auth/login \
  -H "Content-Type: application/json" \
  -d '{"username":"admin","password":"admin123"}'

# Create product (with token)
curl -X POST http://localhost:8080/api/products \
  -H "Authorization: Bearer YOUR_TOKEN" \
  -H "Content-Type: application/json" \
  -d '{"name":"Test Product","price":100000,"type":"hot"}'
```

## Project Structure

```
src/main/java/com/example/shop/
├── ShopApplication.java          # Main application class
├── config/
│   ├── CorsConfig.java          # CORS configuration
│   └── SecurityConfig.java      # Security configuration
├── controller/
│   ├── AuthController.java      # Authentication endpoints
│   ├── ProductController.java   # Product CRUD endpoints
│   └── GlobalExceptionHandler.java # Error handling
├── dto/
│   ├── ProductRequest.java      # Request DTOs
│   ├── ProductListItemDto.java  # Response DTOs
│   ├── ProductDetailDto.java
│   └── PageDto.java
├── entity/
│   ├── Product.java             # JPA entities
│   └── Image.java
├── repository/
│   ├── ProductRepository.java   # Data access layer
│   └── ImageRepository.java
├── security/
│   ├── JwtUtil.java            # JWT utilities
│   ├── JwtAuthFilter.java      # JWT filter
│   └── UserDetailsServiceImpl.java # User service
└── service/
    ├── ProductService.java     # Business logic
    └── StorageService.java     # Firebase integration
```

## Contributing

1. Fork the repository
2. Create feature branch
3. Commit changes
4. Push to branch
5. Create Pull Request

## License

MIT License
