# DESIGN.md

# Adaptive E-Commerce Cart Engine - Design Document

## 1. Project Overview

The Adaptive E-Commerce Cart Engine is a RESTful backend microservice developed using **Node.js**, **Express.js**, and **MongoDB**. It supports multi-user shopping carts, dynamic promotional pricing, checkout summaries, request validation, and automatic cart expiration.

The architecture is modular and follows separation of concerns, making the application easy to maintain and extend.

---

# 2. System Architecture

```text
                Client (Postman)

                       │

                       ▼

                Express Server

                       │

                       ▼

                   API Routes

                       │

                       ▼

                  Controllers

                       │

        ┌──────────────┴──────────────┐
        │                             │
        ▼                             ▼
Validation Middleware        Campaign Engine

                       │

                       ▼

                 MongoDB Atlas
```

---

# 3. Folder Structure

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
├── screenshots
├── README.md
├── DESIGN.md
├── server.js
└── package.json
```

---

# 4. Database Schema Design

## User Collection

| Field | Type     | Description            |
| ----- | -------- | ---------------------- |
| _id   | ObjectId | Unique user identifier |
| name  | String   | User name              |
| email | String   | Unique email address   |

---

## Cart Collection

| Field      | Type     | Description              |
| ---------- | -------- | ------------------------ |
| userId     | ObjectId | Reference to User        |
| items      | Array    | Embedded cart items      |
| subtotal   | Number   | Total before discount    |
| discount   | Number   | Applied discount         |
| finalTotal | Number   | Amount after discount    |
| expiresAt  | Date     | TTL expiration timestamp |
| createdAt  | Date     | Created time             |
| updatedAt  | Date     | Last updated time        |

---

## Item Schema

Each cart item contains:

* productId
* productName
* price
* quantity
* category

---

# 5. Why Embedded Items?

The cart stores products as embedded documents instead of creating a separate collection.

### Advantages

* Single database query
* Faster reads
* Easier subtotal calculation
* Simpler updates
* Better performance for shopping cart use cases

Since cart items are always accessed together with the cart, embedding is more efficient than referencing.

---

# 6. Multi-Tenant Cart Design

Each user owns a separate shopping cart.

```text
User
   │
   ▼
Cart
   │
   ▼
Items[]
```

The `userId` field ensures that one user's cart is isolated from every other user's cart.

---

# 7. API Design

### User APIs

| Method | Endpoint   | Purpose       |
| ------ | ---------- | ------------- |
| POST   | /api/users | Create a user |

---

### Cart APIs

| Method | Endpoint                           | Purpose            |
| ------ | ---------------------------------- | ------------------ |
| POST   | /api/cart/:userId/items            | Add or update item |
| GET    | /api/cart/:userId                  | Retrieve cart      |
| GET    | /api/cart/:userId/checkout         | Checkout summary   |
| DELETE | /api/cart/:userId/items/:productId | Remove item        |

---

# 8. Validation Strategy

Validation is implemented using **Express Validator** before controller execution.

The application validates:

* Product ID
* Product Name
* Price
* Quantity
* Category

Invalid requests return:

* HTTP 400 Bad Request
* Structured validation messages

This prevents invalid data from being stored in MongoDB.

---

# 9. Promotional Campaign Engine

The promotional logic is implemented separately inside:

```text
utils/campaignEngine.js
```

This keeps the controller lightweight and improves maintainability.

### Discount Rules

| Cart Value        | Campaign | Discount |
| ----------------- | -------- | -------- |
| Below ₹5,000      | None     | 0%       |
| ₹5,000 – ₹9,999   | Silver   | 5%       |
| ₹10,000 – ₹19,999 | Gold     | 10%      |
| ₹20,000+          | Platinum | 15%      |

### Diversity Bonus

If the cart contains products from three or more unique categories:

* Additional ₹300 discount

---

# 10. Feature X – Automatic Cart Expiration

A production-ready enhancement was implemented using **MongoDB TTL (Time-To-Live)** indexes.

Each cart includes an `expiresAt` field.

Whenever a cart is updated:

* Expiration time is refreshed.
* MongoDB automatically removes expired carts.

### Benefits

* Prevents stale carts
* Saves storage
* Reduces database maintenance
* No scheduled cleanup job required

---

# 11. Error Handling

The application returns meaningful HTTP status codes.

| Status | Description            |
| ------ | ---------------------- |
| 200    | Success                |
| 201    | Resource created       |
| 400    | Validation error       |
| 404    | User or cart not found |
| 500    | Internal server error  |

---

# 12. Edge Cases Considered

* User does not exist
* Cart does not exist
* Duplicate product added
* Updating existing product quantity
* Invalid request payload
* Empty cart checkout
* Removing a product that is not present
* Duplicate email during user creation

---

# 13. Architectural Trade-offs

### Advantages

* Modular architecture
* Easy to extend
* Fast cart retrieval
* Embedded schema improves performance
* Separate campaign engine improves maintainability

### Limitations

* Authentication not implemented
* Inventory validation not included
* Payment integration not included
* Coupon management not implemented

These features can be added without changing the existing architecture.

---

# 14. Future Enhancements

* JWT Authentication
* Role-Based Authorization
* Product Inventory Service
* Coupon & Voucher Engine
* Payment Gateway Integration
* Redis Caching
* Docker Deployment
* Swagger/OpenAPI Documentation
* Unit Testing (Jest)
* CI/CD Pipeline

---

# 15. Conclusion

The Adaptive E-Commerce Cart Engine demonstrates a clean and modular backend architecture with multi-user support, robust validation, dynamic promotional pricing, automatic cart expiration, and RESTful API design. The project emphasizes maintainability, scalability, and production-ready engineering practices while leaving room for future enhancements.
