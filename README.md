# Adaptive E-Commerce Cart Engine

## Overview

Adaptive E-Commerce Cart Engine is a production-ready shopping cart microservice built using **Node.js**, **Express.js**, and **MongoDB**. It supports multi-user cart management, dynamic promotional pricing, checkout summaries, input validation, and automatic cart expiration using MongoDB TTL indexes.

This project was developed as part of the Backend Engineering Technical Assessment.

---

# Tech Stack

* Node.js
* Express.js
* MongoDB Atlas
* Mongoose
* Express Validator
* Morgan
* Dotenv
* CORS

---

# Project Structure

```text
ecommerce-cart-engine
│
├── config
│   └── db.js
│
├── controllers
│   └── cartController.js
│
├── middleware
│   └── validation.js
│
├── models
│   ├── User.js
│   └── Cart.js
│
├── routes
│   ├── cartRoutes.js
│   └── userRoutes.js
│
├── utils
│   └── campaignEngine.js
│
├── .env.example
├── .gitignore
├── server.js
├── package.json
├── README.md
└── DESIGN.md
```

---

# Installation

Clone the repository

```bash
git clone <repository-url>
```

Move into the project

```bash
cd ecommerce-cart-engine
```

Install dependencies

```bash
npm install
```

Create a `.env` file

```env
PORT=5000
MONGO_URI=your_mongodb_connection_string
```

Start the server

```bash
npm run dev
```

---

# API Endpoints

## 1. Create User

**POST**

```
/api/users
```

### Request

```json
{
  "name": "Harini",
  "email": "harini_test@gmail.com"
}
```

### Sample Response

```json
{
  "_id": "6a3d6ef30581abc972df25b3",
  "name": "Harini",
  "email": "harini_test@gmail.com"
}
```

### Output

![Create User](image.png)

---

## 2. Add / Update Item

**POST**

```
/api/cart/:userId/items
```

### Request

```json
{
    "productId":"P101",
    "productName":"Laptop",
    "price":50000,
    "quantity":1,
    "category":"Electronics"
}
```

### Output

![Add Item](image-1.png)

---

## 3. Get Cart

**GET**

```
/api/cart/:userId
```

### Sample Response

```json
{
    "success": true,
    "cart": {
        "subtotal": 52000,
        "discount": 0,
        "finalTotal": 52000,
        "items": [
            {
                "productId": "P101",
                "productName": "Laptop"
            },
            {
                "productId": "P102",
                "productName": "Mouse"
            }
        ]
    }
}
```


![Get_Cart](image-3.png)
## 4. Checkout

**GET**

```
/api/cart/:userId/checkout
```

### Sample Response

```json
{
    "success": true,
    "campaign": "Platinum",
    "subtotal": 52000,
    "discount": 7800,
    "finalTotal": 44200
}
```

### Output

```markdown

```
![Checkout](image-4.png)
---

## 5. Remove Item

**DELETE**

```
/api/cart/:userId/items/:productId
```

### Sample Response

```json
{
    "success": true,
    "message": "Item removed successfully"
}
```

### Output

```markdown

```
![Remove_Item](image-5.png)
---

## 6. Validation

Send an invalid request.

### Request

```json
{
    "productId": "",
    "productName": "",
    "price": -10,
    "quantity": 0,
    "category": ""
}
```

### Response

```json
{
    "success": false,
    "errors": [
        {
            "msg": "Product ID is required"
        },
        {
            "msg": "Product Name is required"
        },
        {
            "msg": "Price must be greater than 0"
        },
        {
            "msg": "Quantity must be greater than 0"
        },
        {
            "msg": "Category is required"
        }
    ]
}
```

### Output

```markdown
```
![Validation](image-6.png)
---

## 7. MongoDB TTL Feature

Each cart stores an `expiresAt` field.

Example:

```text
expiresAt
2026-06-26T18:01:13.529+00:00
```

### Output

```markdown

```
![TTL](image-7.png)
---

# Promotional Campaign Engine

| Cart Value        | Campaign | Discount |
| ----------------- | -------- | -------- |
| Below ₹5,000      | None     | 0%       |
| ₹5,000 – ₹9,999   | Silver   | 5%       |
| ₹10,000 – ₹19,999 | Gold     | 10%      |
| ₹20,000 and above | Platinum | 15%      |

### Bonus

* ₹300 additional discount for carts containing products from **three or more categories**.

---

# Input Validation

The application validates:

* Product ID
* Product Name
* Price > 0
* Quantity > 0
* Category

Invalid requests return **HTTP 400 Bad Request** with descriptive validation messages.

---

# Feature X – Automatic Cart Expiration

The application uses **MongoDB TTL (Time-To-Live)** indexes.

Every cart includes an `expiresAt` field.

Benefits:

* Automatically removes abandoned carts
* Prevents stale data
* Optimizes database storage
* Production-ready implementation

---

# Future Improvements

* JWT Authentication
* Product Inventory Integration
* Coupon Engine
* Payment Gateway
* Redis Cache
* Order Management
* Docker Support
* Swagger API Documentation
* Unit Testing

---

# Author

**Harini S**
