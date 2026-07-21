# NCShop — Backend

> **Important:** This backend is one half of the NCShop project. You must include **both the `backend` and `frontend` codebases** in the same repository to run the application. The API serves data to the React client and, in production, also hosts the built frontend. See the [root README](../README.md) for full setup instructions.

Express REST API for the NCShop eCommerce store. Handles authentication, product and order management, image uploads, and server-side PayPal payment verification.

## Tech Stack

- Node.js (ES modules)
- Express 5
- MongoDB with Mongoose 9
- JWT & bcryptjs
- Multer (image uploads)
- cookie-parser

## Project Structure

```
backend/
├── config/
│   └── db.js                 # MongoDB connection
├── controllers/
│   ├── orderController.js    # Orders, PayPal payment, delivery
│   ├── productController.js  # Products, reviews, top products
│   └── userController.js     # Auth, profile, user management
├── data/
│   ├── products.js           # Seed product data
│   └── users.js              # Seed user data
├── middleware/
│   ├── asyncHandler.js       # Async route error wrapper
│   ├── authMiddleware.js     # JWT protect & admin guards
│   ├── checkObjectId.js      # MongoDB ObjectId validation
│   └── errorMiddleware.js    # 404 and error handling
├── models/
│   ├── orderModel.js
│   ├── productModel.js
│   └── userModel.js
├── routes/
│   ├── orderRoutes.js
│   ├── productRoutes.js
│   ├── uploadRoutes.js
│   └── userRoutes.js
├── utils/
│   ├── calcPrices.js         # Order price calculations
│   ├── generateToken.js      # JWT generation & cookie setup
│   └── paypal.js             # PayPal token & payment verification
├── seeder.js                 # Import/destroy sample data
└── server.js                 # Express entry point
```

Uploaded images are stored in the project root `uploads/` directory and served at `/uploads`.

## API Endpoints

| Method | Endpoint | Access | Description |
| ------ | -------- | ------ | ----------- |
| GET | `/api/products` | Public | List products (search & pagination) |
| GET | `/api/products/top` | Public | Top-rated products |
| GET | `/api/products/:id` | Public | Product details |
| POST | `/api/products/:id/reviews` | Private | Create product review |
| POST/PUT/DELETE | `/api/products` | Admin | Create, update, delete products |
| POST | `/api/users` | Public | Register user |
| POST | `/api/users/auth` | Public | Login |
| POST | `/api/users/logout` | Public | Logout |
| GET/PUT | `/api/users/profile` | Private | Get/update profile |
| GET/PUT/DELETE | `/api/users/:id` | Admin | Manage users |
| POST | `/api/orders` | Private | Create order |
| GET | `/api/orders/mine` | Private | Logged-in user orders |
| GET | `/api/orders/:id` | Private | Order details |
| PUT | `/api/orders/:id/pay` | Private | Mark order paid (PayPal verified) |
| PUT | `/api/orders/:id/deliver` | Admin | Mark order delivered |
| GET | `/api/orders` | Admin | All orders |
| POST | `/api/upload` | Public | Upload product image |
| GET | `/api/config/paypal` | Public | PayPal client ID |

## Environment Variables

Create a `.env` file in the **project root** (not inside `backend/`):

```bash
cp .env.example .env
```

| Variable | Description | Example |
| -------- | ----------- | ------- |
| `NODE_ENV` | Application environment | `development` |
| `PORT` | Server port | `5001` |
| `MONGO_URI` | MongoDB connection string | `mongodb://127.0.0.1:27017/ncshop` |
| `JWT_SECRET` | JWT signing secret | A long random string |
| `PAGINATION_LIMIT` | Products per page | `8` |
| `PAYPAL_CLIENT_ID` | PayPal client ID | From PayPal Developer Dashboard |
| `PAYPAL_CLIENT_SECRET` | PayPal client secret | From PayPal Developer Dashboard |
| `PAYPAL_API_URL` | PayPal REST API URL | `https://api-m.sandbox.paypal.com` |

> **Note:** `backend/utils/paypal.js` reads the client secret as `PAYPAL_APP_SECRET`. Set `PAYPAL_APP_SECRET` in your `.env` to match your PayPal client secret value.

## Setup & Run

From the **project root**:

```bash
# Install dependencies
npm install

# Configure environment
cp .env.example .env

# Seed sample data (optional)
npm run data:import

# Run backend and frontend together (recommended)
npm run dev
```

Backend only:

```bash
npm run server
```

- API URL: [http://localhost:5001](http://localhost:5001)

### Scripts (run from project root)

| Script | Description |
| ------ | ----------- |
| `npm run server` | Start API with Nodemon |
| `npm start` | Start production server |
| `npm run data:import` | Seed database with sample data |
| `npm run data:destroy` | Remove seeded data |

Default admin credentials after seeding (`backend/data/users.js`):

- Email: `admin@example.com`
- Password: `123456`
