# 🛍️ Vastram — Premium eCommerce Clothing Brand

A full-stack eCommerce website for a clothing brand selling Men's and Women's fashion.

## 🗂️ Folder Structure

```
vastram/
├── backend/
│   ├── middleware/
│   │   ├── authMiddleware.js     # JWT protect + admin role
│   │   └── uploadMiddleware.js   # Multer image upload
│   ├── models/
│   │   ├── User.js
│   │   ├── Product.js
│   │   ├── Order.js
│   │   └── Review.js
│   ├── routes/
│   │   ├── authRoutes.js
│   │   ├── productRoutes.js
│   │   ├── orderRoutes.js
│   │   ├── reviewRoutes.js
│   │   └── adminRoutes.js
│   ├── uploads/                  # Product images stored here
│   ├── .env.example
│   ├── package.json
│   └── server.js
│
└── frontend/
    ├── public/
    │   └── index.html
    ├── src/
    │   ├── components/
    │   │   └── common/
    │   │       ├── Navbar.jsx
    │   │       ├── Footer.jsx
    │   │       ├── ProductCard.jsx
    │   │       └── ProtectedRoute.jsx
    │   ├── context/
    │   │   ├── AuthContext.jsx
    │   │   └── CartContext.jsx
    │   ├── pages/
    │   │   ├── HomePage.jsx
    │   │   ├── ProductListingPage.jsx
    │   │   ├── ProductDetailsPage.jsx
    │   │   ├── CartPage.jsx
    │   │   ├── CheckoutPage.jsx
    │   │   ├── UserDashboard.jsx
    │   │   ├── LoginPage.jsx
    │   │   ├── RegisterPage.jsx
    │   │   └── AdminDashboard.jsx
    │   ├── utils/
    │   │   └── api.js
    │   ├── App.jsx
    │   ├── index.js
    │   └── index.css
    ├── tailwind.config.js
    └── package.json
```

## ⚙️ Tech Stack

| Layer        | Technology                        |
|--------------|-----------------------------------|
| Frontend     | React 18, React Router v6, Tailwind CSS |
| Backend      | Node.js, Express.js               |
| Database     | MongoDB + Mongoose                |
| Auth         | JWT (JSON Web Tokens)             |
| File Upload  | Multer                            |
| HTTP Client  | Axios                             |

## 🚀 Setup & Run

### Prerequisites
- Node.js v16+
- MongoDB (local or Atlas)
- npm or yarn

---

### 1. Backend Setup

```bash
cd vastram/backend
npm install
cp .env.example .env
# Edit .env and set your MONGO_URI and JWT_SECRET
npm run dev
# Server runs on http://localhost:5000
```

### 2. Frontend Setup

```bash
cd vastram/frontend
npm install
npm start
# App runs on http://localhost:3000
```

---

## 🔐 API Routes

### Auth
| Method | Endpoint            | Description        |
|--------|---------------------|--------------------|
| POST   | /api/auth/register  | Register user      |
| POST   | /api/auth/login     | Login user         |
| GET    | /api/auth/me        | Get current user   |

### Products
| Method | Endpoint             | Auth         | Description         |
|--------|----------------------|--------------|---------------------|
| GET    | /api/products        | Public       | Get all products    |
| GET    | /api/products/:id    | Public       | Get single product  |
| POST   | /api/products        | Admin        | Create product      |
| PUT    | /api/products/:id    | Admin        | Update product      |
| DELETE | /api/products/:id    | Admin        | Delete product      |

### Orders
| Method | Endpoint                  | Auth  | Description         |
|--------|---------------------------|-------|---------------------|
| POST   | /api/orders               | User  | Place order         |
| GET    | /api/orders/myorders      | User  | Get own orders      |
| GET    | /api/orders               | Admin | Get all orders      |
| PUT    | /api/orders/:id/status    | Admin | Update order status |

### Reviews
| Method | Endpoint                 | Auth   | Description          |
|--------|--------------------------|--------|----------------------|
| GET    | /api/reviews/:productId  | Public | Get product reviews  |
| POST   | /api/reviews/:productId  | User   | Add a review         |

### Admin
| Method | Endpoint         | Auth  | Description     |
|--------|------------------|-------|-----------------|
| GET    | /api/admin/stats | Admin | Dashboard stats |
| GET    | /api/admin/users | Admin | All users       |

---

## 👑 Create Admin User

After registering a user, update their role in MongoDB:

```js
db.users.updateOne({ email: "admin@vastram.com" }, { $set: { role: "admin" } })
```

---

## ✨ Features

**User Features:**
- 🔐 JWT Authentication (Register/Login)
- 🛍️ Browse Men's & Women's Collections
- 🛒 Add to Cart with quantity management
- 💳 Checkout with delivery address (COD)
- 📦 Order History & Tracking
- ⭐ Product Reviews & Ratings

**Admin Features:**
- 📊 Dashboard with stats
- ➕ Add/Edit/Delete Products with image upload
- 📋 View & manage all orders
- 🔄 Update order status (Pending/Shipped/Delivered)

---

## 🎨 Design

- **Color Palette:** Creamy beige/cream backgrounds with charcoal and gold accents
- **Typography:** Playfair Display (headings), Cormorant Garamond (subtext), Lato (body)
- **Responsive:** Fully mobile-optimized using Tailwind CSS
- **Animations:** Smooth hover effects, auto-rotating hero slider

---

## 🌐 Environment Variables

```env
PORT=5000
MONGO_URI=mongodb://localhost:27017/vastram
JWT_SECRET=your_super_secret_key
NODE_ENV=development
```
