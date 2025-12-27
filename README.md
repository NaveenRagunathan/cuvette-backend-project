# 📚 Book Catalog API

A RESTful API for managing a book catalog with JWT-based authentication, built with Node.js, Express, and MongoDB.

## 🚀 Live Demo

- **API Base URL:** `https://your-app.onrender.com`
- **Swagger Documentation:** `https://your-app.onrender.com/api-docs`

## ✨ Features

- ✅ User registration and authentication with JWT
- ✅ CRUD operations for books
- ✅ Public and protected routes
- ✅ Password hashing with bcrypt
- ✅ MongoDB database with Mongoose
- ✅ Comprehensive API documentation with Swagger
- ✅ Input validation and error handling
- ✅ Automated test suite (22 tests, 100% pass rate)

## 🛠️ Tech Stack

- **Runtime:** Node.js
- **Framework:** Express.js
- **Database:** MongoDB with Mongoose
- **Authentication:** JWT (jsonwebtoken)
- **Password Hashing:** bcrypt
- **Documentation:** Swagger (OpenAPI 3.0)
- **Testing:** Axios (automated tests)

## 📋 API Endpoints

### Authentication
- `POST /api/users/register` - Register a new user
- `POST /api/users/login` - Login and get JWT token

### Books (Public)
- `GET /api/books` - Get all books
- `GET /api/books/:id` - Get book by ID

### Books (Protected - Requires JWT)
- `POST /api/books` - Create a new book
- `PUT /api/books/:id` - Update a book
- `DELETE /api/books/:id` - Delete a book

## 🔧 Installation

### Prerequisites
- Node.js (v14 or higher)
- MongoDB (local or Atlas)
- Git

### Local Setup

1. **Clone the repository**
   ```bash
   git clone https://github.com/NaveenRagunathan/cuvette-backend-project.git
   cd cuvette-backend-project
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Create .env file**
   ```bash
   MONGO_URI=mongodb://localhost:27017/book-catalog
   JWT_SECRET=your_super_secret_key_change_this_in_production
   PORT=5000
   ```

4. **Start the server**
   ```bash
   npm start
   # or for development with nodemon
   npm run dev
   ```

5. **Access the API**
   - API: `http://localhost:5000`
   - Swagger Docs: `http://localhost:5000/api-docs`

## 🧪 Testing

Run the automated test suite:
```bash
node test.js
```

**Test Coverage:**
- 22 comprehensive tests
- 100% pass rate
- Covers authentication, CRUD, validation, and security

## 📦 Deployment to Render

### Step 1: Push to GitHub
```bash
git init
git add .
git commit -m "Initial commit"
git remote add origin https://github.com/NaveenRagunathan/cuvette-backend-project.git
git push -u origin main
```

### Step 2: Deploy on Render

1. Go to [Render Dashboard](https://dashboard.render.com/)
2. Click **"New +"** → **"Web Service"**
3. Connect your GitHub repository
4. Configure the service:
   - **Name:** `book-catalog-api`
   - **Environment:** `Node`
   - **Build Command:** `npm install`
   - **Start Command:** `node server.js`
   - **Instance Type:** Free

5. Add Environment Variables:
   - `MONGO_URI` - Your MongoDB Atlas connection string
   - `JWT_SECRET` - Your secret key (generate a strong random string)
   - `PORT` - 5000

6. Click **"Create Web Service"**

7. Wait for deployment (2-3 minutes)

8. Access your API at the provided Render URL

### MongoDB Atlas Setup (for Production)

1. Go to [MongoDB Atlas](https://www.mongodb.com/cloud/atlas)
2. Create a free cluster
3. Create a database user
4. Whitelist all IPs (0.0.0.0/0) for Render
5. Get your connection string
6. Add to Render environment variables

## 📖 API Documentation

Visit `/api-docs` for interactive Swagger documentation where you can:
- View all endpoints
- Test API calls directly
- See request/response schemas
- Authenticate with JWT tokens

## 🔐 Authentication

Protected routes require a JWT token in the Authorization header:

```
Authorization: Bearer <your_jwt_token>
```

**How to get a token:**
1. Register a user: `POST /api/users/register`
2. Login: `POST /api/users/login`
3. Copy the returned token
4. Use it in the Authorization header for protected routes

## 📝 Example Usage

### Register User
```bash
curl -X POST http://localhost:5000/api/users/register \
  -H "Content-Type: application/json" \
  -d '{
    "name": "John Doe",
    "email": "john@example.com",
    "password": "password123"
  }'
```

### Login
```bash
curl -X POST http://localhost:5000/api/users/login \
  -H "Content-Type: application/json" \
  -d '{
    "email": "john@example.com",
    "password": "password123"
  }'
```

### Create Book (with JWT)
```bash
curl -X POST http://localhost:5000/api/books \
  -H "Content-Type: application/json" \
  -H "Authorization: Bearer YOUR_JWT_TOKEN" \
  -d '{
    "title": "Atomic Habits",
    "author": "James Clear",
    "genre": "Self-Help",
    "price": 499,
    "inStock": true
  }'
```

## 📁 Project Structure

```
├── config/
│   ├── db.js              # MongoDB connection
│   └── swagger.js         # Swagger configuration
├── controllers/
│   ├── userController.js  # User authentication logic
│   └── bookController.js  # Book CRUD logic
├── middleware/
│   └── authMiddleware.js  # JWT authentication
├── models/
│   ├── User.js           # User schema
│   └── Book.js           # Book schema
├── routes/
│   ├── userRoutes.js     # User endpoints
│   └── bookRoutes.js     # Book endpoints
├── .env                  # Environment variables
├── .gitignore           # Git ignore file
├── package.json         # Dependencies
├── server.js            # Main entry point
└── test.js              # Automated tests
```

## 🤝 Contributing

Contributions are welcome! Please feel free to submit a Pull Request.

## 📄 License

This project is licensed under the ISC License.

## 👤 Author

**Naveen Ragunathan**
- GitHub: [@NaveenRagunathan](https://github.com/NaveenRagunathan)

## 🙏 Acknowledgments

- Built as part of Cuvette Backend Module Test
- Uses industry-standard best practices for Node.js APIs
- Comprehensive testing and documentation included

---

**Made with ❤️ using Node.js, Express, and MongoDB**
