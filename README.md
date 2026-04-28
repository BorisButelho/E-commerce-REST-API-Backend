# E-Commerce REST API Backend

A scalable E-Commerce backend built using Node.js, Express.js, and MongoDB Atlas.
This project provides secure authentication, product management, and shopping cart APIs for an online store.

---

## Features

### Authentication

* User Registration
* User Login
* JWT Token Authentication
* Password Hashing using bcryptjs

### Product Management

* Add Product
* View All Products
* View Product by ID
* Update Product
* Delete Product

### Cart Management

* Add Item to Cart
* View User Cart
* Remove Item from Cart

### Backend Features

* RESTful API Architecture
* MongoDB Atlas Cloud Database
* Environment Variables with dotenv
* Auto Restart using Nodemon

---

## Tech Stack

* Node.js
* Express.js
* MongoDB Atlas
* Mongoose
* JWT
* bcryptjs
* dotenv
* Nodemon

---

## Project Structure

```bash
ecommerce-api/
│── models/
│── routes/
│── middleware/
│── .env
│── server.js
│── package.json
```

---

## Installation

```bash
git clone <your-repo-url>
cd ecommerce-api
npm install
```

---

## Environment Variables

Create a `.env` file:

```env
MONGO_URI=your_mongodb_connection_string
JWT_SECRET=your_secret_key
PORT=5000
```

---

## Run Project

```bash
npm run dev
```

or

```bash
node server.js
```

---

## API Endpoints

### Auth

```http
POST /api/auth/register
POST /api/auth/login
```

### Products

```http
GET /api/products
GET /api/products/:id
POST /api/products
PUT /api/products/:id
DELETE /api/products/:id
```

### Cart

```http
POST /api/cart/add
GET /api/cart/:userEmail
DELETE /api/cart/:userEmail/:productId
```

---

## Sample Login Response

```json
{
  "msg": "Login successful",
  "token": "jwt_token_here"
}
```

---

## Future Improvements

* Order Management
* Payment Gateway Integration
* Admin Dashboard
* Wishlist
* Product Search & Filters
* Deployment

