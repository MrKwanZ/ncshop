# NCShop

A full-stack eCommerce web application built with the MERN stack. Users can browse products, manage a shopping cart, complete checkout with PayPal, and leave reviews. Admins can manage products, users, and orders through a protected dashboard.

## Project Overview

NCShop is a modern online store that connects a React frontend to a REST API backend. The app supports user registration and authentication, product search and pagination, a multi-step checkout flow, and PayPal payments with server-side verification. Admin users can create and edit products, upload images, manage users, mark orders as delivered, and track order history.

**Key features:**

- Product catalog with search, pagination, top-rated carousel, and reviews
- User authentication with JWT stored in HTTP-only cookies
- Shopping cart persisted in local storage
- Multi-step checkout: sign in → shipping → payment → place order
- PayPal checkout on the frontend with backend payment verification
- Admin dashboard for products, users, and orders
- Image uploads for product management (JPEG, PNG, WebP)
- Sample data seeder for local development
- Storefront styled as a photography-first shop with a white canvas, pill buttons, and a clear buy flow

## Project Structure

```
ncshop/
├── backend/
│   ├── config/
│   │   └── db.js                 # MongoDB connection
│   ├── controllers/
│   │   ├── orderController.js    # Order CRUD, PayPal payment, delivery
│   │   ├── productController.js  # Product CRUD, reviews, top products
│   │   └── userController.js     # Auth, profile, user management
│   ├── data/
│   │   ├── products.js           # Seed product data
│   │   └── users.js              # Seed user data
│   ├── middleware/
│   │   ├── asyncHandler.js       # Async route error wrapper
│   │   ├── authMiddleware.js     # JWT protect & admin guards
│   │   ├── checkObjectId.js      # MongoDB ObjectId validation
│   │   └── errorMiddleware.js    # 404 and error handling
│   ├── models/
│   │   ├── orderModel.js
│   │   ├── productModel.js
│   │   └── userModel.js
│   ├── routes/
│   │   ├── orderRoutes.js
│   │   ├── productRoutes.js
│   │   ├── uploadRoutes.js
│   │   └── userRoutes.js
│   ├── utils/
│   │   ├── calcPrices.js         # Order price calculations
│   │   ├── generateToken.js      # JWT generation & cookie setup
│   │   └── paypal.js             # PayPal token & payment verification
│   ├── seeder.js                 # Import/destroy sample data
│   └── server.js                 # Express app entry point
├── frontend/
│   ├── public/                   # Static HTML, manifest, robots.txt
│   └── src/
│       ├── assets/               # Logo and global styles
│       ├── components/           # Header, Footer, Product, Paginate, etc.
│       ├── screens/              # Page views
│       │   └── admin/            # Admin product, user, and order screens
│       ├── slices/               # Redux slices and RTK Query API endpoints
│       ├── utils/                # Cart helpers
│       ├── App.js                # Layout shell (Header, Footer, Outlet)
│       ├── constants.js          # API endpoint paths
│       ├── index.js              # React entry point and route definitions
│       └── store.js              # Redux store configuration
├── uploads/                      # Uploaded product images (served statically)
├── .env.example                  # Environment variable template
├── .gitignore
├── package.json                  # Root scripts and backend dependencies
└── README.md
```

## Tech Stack

| Layer    | Technologies |
| -------- | ------------ |
| Frontend | React 19, React Router DOM 7, Redux Toolkit (RTK Query), React Bootstrap 5, PayPal React SDK, React Helmet Async, React Toastify, React Icons |
| Backend  | Node.js (ES modules), Express 5, JWT, bcryptjs, Multer, cookie-parser |
| Database | MongoDB with Mongoose 9 |
| Tooling  | Create React App, Concurrently, Nodemon, dotenv |

## Architecture Overview

In development, the React app runs on port `3000` and proxies API requests to the Express server on port `5001`. In production, Express serves the built React app and handles all API routes from a single server.

```mermaid
flowchart LR
    subgraph Client
        Browser[Browser]
        React[React SPA]
        Redux[Redux / RTK Query]
    end

    subgraph Server
        Express[Express API]
        Auth[JWT Auth Middleware]
        Upload[Multer File Upload]
        PayPalVerify[PayPal Verification]
    end

    subgraph External
        PayPal[PayPal API]
    end

    subgraph Data
        MongoDB[(MongoDB)]
        Files[/uploads/]
    end

    Browser --> React
    React --> Redux
    Redux -->|REST /api/*| Express
    Express --> Auth
    Express --> Upload
    Express --> PayPalVerify
    Auth --> MongoDB
    Express --> MongoDB
    Upload --> Files
    React -->|PayPal SDK| PayPal
    Express -->|Client ID config| React
    PayPalVerify --> PayPal
```

**Request flow:**

1. The React frontend dispatches API calls via RTK Query to Express endpoints (`/api/products`, `/api/users`, `/api/orders`, `/api/upload`).
2. Protected routes use JWT middleware; tokens are issued on login and stored in HTTP-only cookies.
3. Mongoose models persist users, products, and orders in MongoDB.
4. Product images are uploaded with Multer and served from the `/uploads` directory.
5. PayPal client ID is fetched from `/api/config/paypal`; checkout runs on the frontend via the PayPal SDK.
6. After payment, the backend verifies the transaction with the PayPal REST API before marking an order as paid.

### API Endpoints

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

### Frontend Routes

| Route | Access | Screen |
| ----- | ------ | ------ |
| `/` | Public | Home (product listing) |
| `/search/:keyword` | Public | Search results |
| `/page/:pageNumber` | Public | Paginated products |
| `/product/:id` | Public | Product details |
| `/cart` | Public | Shopping cart |
| `/login`, `/register` | Public | Authentication |
| `/shipping`, `/payment`, `/placeorder` | Private | Checkout steps |
| `/order/:id`, `/profile` | Private | Order details, user profile |
| `/admin/productlist` | Admin | Manage products |
| `/admin/userlist` | Admin | Manage users |
| `/admin/orderlist` | Admin | Manage orders |

Navigation uses React Router DOM `Link` with React Bootstrap components via the `as={Link}` prop pattern.

## Setup

### Requirements

- [Node.js](https://nodejs.org/) (v18 or later recommended)
- [MongoDB](https://www.mongodb.com/) (local instance or [MongoDB Atlas](https://www.mongodb.com/cloud/atlas))
- npm (included with Node.js)
- A [PayPal Developer](https://developer.paypal.com/) sandbox account (for checkout payments)

### Installation

1. **Clone the repository**

   ```bash
   git clone https://github.com/MrKwanZ/ncshop.git
   cd ncshop
   ```

2. **Install dependencies**

   ```bash
   npm install
   npm install --prefix frontend
   ```

3. **Configure environment variables**

   Copy the example file and fill in your values:

   ```bash
   cp .env.example .env
   ```

   | Variable | Description | Example |
   | -------- | ----------- | ------- |
   | `NODE_ENV` | Application environment | `development` |
   | `PORT` | Backend server port | `5001` |
   | `MONGO_URI` | MongoDB connection string | `mongodb://127.0.0.1:27017/ncshop` |
   | `JWT_SECRET` | Secret key for signing JWT tokens | A long random string |
   | `PAGINATION_LIMIT` | Number of products per page | `8` |
   | `PAYPAL_CLIENT_ID` | PayPal client ID (frontend checkout) | From PayPal Developer Dashboard |
   | `PAYPAL_CLIENT_SECRET` | PayPal client secret (see note below) | From PayPal Developer Dashboard |
   | `PAYPAL_API_URL` | PayPal REST API base URL (required by backend) | `https://api-m.sandbox.paypal.com` |

   > **Note:** The backend PayPal utility (`backend/utils/paypal.js`) reads the client secret as `PAYPAL_APP_SECRET`. Set `PAYPAL_APP_SECRET` in your `.env` to the same value as your PayPal client secret, or rename the variable in `.env.example` to match.

4. **Seed the database** (optional)

   Load sample users and products into MongoDB:

   ```bash
   npm run data:import
   ```

   To remove seeded data:

   ```bash
   npm run data:destroy
   ```

   Default credentials after seeding (see `backend/data/users.js`):

   | Role | Email | Password |
   | ---- | ----- | -------- |
   | Admin | `admin@example.com` | `123456` |
   | User | `neil@example.com` | `123456` |
   | User | `chris@example.com` | `123456` |

### Running the Project

**Development** — runs the backend and frontend concurrently:

```bash
npm run dev
```

- Frontend: [http://localhost:3000](http://localhost:3000)
- Backend API: [http://localhost:5001](http://localhost:5001)

**Backend only:**

```bash
npm run server
```

**Frontend only:**

```bash
npm run client
```

**Production:**

```bash
npm run build
NODE_ENV=production npm start
```

The production build serves the React app from Express on the port defined by `PORT`.

### Available Scripts

| Script | Description |
| ------ | ----------- |
| `npm run dev` | Start backend and frontend in development |
| `npm run server` | Start backend with Nodemon |
| `npm run client` | Start React development server |
| `npm start` | Start production server |
| `npm run build` | Install deps and build frontend |
| `npm run data:import` | Seed database with sample data |
| `npm run data:destroy` | Remove seeded data from database |

## License

MIT
