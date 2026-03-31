# 🚀 NestJS REST API

A RESTful API built with NestJS and TypeScript featuring authentication, product management, and user profiles with image upload.

## 🔗 Links
- **GitHub:** [https://github.com/mhelmasry-dev/NestJS-REST-API](https://github.com/mhelmasry-dev/NestJS-REST-API)

---

## ✨ Features

- 🔐 **Authentication** — Signup & Login with JWT (Access & Refresh Tokens)
- 👤 **User Management** — Profile management with image upload
- 📦 **Product Management** — Full CRUD with role-based access
- 🛡️ **Guards & Roles** — Admin & User role authorization
- ✅ **Validation** — DTO validation with class-validator & Joi
- ☁️ **Cloudinary** — Image upload & management

---

## 🛠️ Tech Stack

| Technology | Usage |
|------------|-------|
| NestJS | Framework |
| TypeScript | Language |
| MongoDB + Mongoose | Database |
| JWT | Authentication |
| Cloudinary | Image Upload |
| class-validator | DTO Validation |
| Joi | Schema Validation |
| Bcrypt | Password Hashing |

---

## 📁 Project Structure

```
src/
├── modules/
│   ├── auth/          # Authentication (signup, login)
│   ├── user/          # User profile & image upload
│   └── product/       # Product CRUD
├── guard/             # JWT Auth Guard
├── roles/             # Roles decorator
├── pipe/              # Validation pipe
├── utils/             # Cloudinary service
└── schema/            # Mongoose schemas
```

---

## 📚 API Endpoints

### 🔐 Auth
| Method | Endpoint | Description |
|--------|----------|-------------|
| POST | `/auth/signup` | Register a new user |
| POST | `/auth/login` | Login and get tokens |

### 👤 User
| Method | Endpoint | Description | Auth |
|--------|----------|-------------|------|
| GET | `/user` | Get current user | Admin |
| PATCH | `/user/image` | Upload profile image | ✅ |

### 📦 Product
| Method | Endpoint | Description | Auth |
|--------|----------|-------------|------|
| GET | `/product` | Get all products | ❌ |
| POST | `/product` | Create product | Admin |
| PUT | `/product/:id` | Update product | ✅ |
| DELETE | `/product/:id` | Delete product | ✅ |

---

## 🚀 Getting Started

```bash
# Clone the repository
git clone https://github.com/mhelmasry-dev/NestJS-REST-API.git

# Navigate to the project
cd NestJS-REST-API

# Install dependencies
npm install

# Create .env file
cp .env.example .env

# Start the server
npm run start:dev
```

### Environment Variables

```env
PORT=3000
MONGODB_URI=your_mongodb_connection_string
JWT_SECRET=your_jwt_secret
CLOUDINARY_CLOUD_NAME=your_cloud_name
CLOUDINARY_API_KEY=your_api_key
CLOUDINARY_API_SECRET=your_api_secret
```

---

## 👨‍💻 Author

**Mohammed Elmasry**
- GitHub: [@mhelmasry-dev](https://github.com/mhelmasry-dev)
