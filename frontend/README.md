# NCShop — Frontend

> **Important:** This frontend is one half of the NCShop project. You must include **both the `frontend` and `backend` codebases** in the same repository to run the application. The UI depends on the Express API for authentication, products, orders, uploads, and PayPal configuration. See the [root README](../README.md) for full setup instructions.

React single-page application for the NCShop eCommerce store. Handles product browsing, cart management, checkout, user profiles, and the admin dashboard.

## Tech Stack

- React 19
- React Router DOM 7
- Redux Toolkit & RTK Query
- React Bootstrap 5
- PayPal React SDK
- React Helmet Async, React Toastify, React Icons
- Create React App

## Project Structure

```
frontend/
├── public/                 # HTML template, manifest, robots.txt
└── src/
    ├── assets/             # Logo and global CSS
    ├── components/         # Reusable UI (Header, Footer, Product, Paginate, etc.)
    ├── screens/            # Page views
    │   └── admin/          # Admin product, user, and order screens
    ├── slices/             # Redux state and RTK Query API slices
    ├── utils/              # Cart helpers
    ├── App.js              # Layout shell
    ├── constants.js        # API endpoint paths
    ├── index.js            # Entry point and route definitions
    └── store.js            # Redux store
```

## Routes

| Route | Access | Description |
| ----- | ------ | ----------- |
| `/` | Public | Product listing |
| `/search/:keyword` | Public | Search results |
| `/page/:pageNumber` | Public | Paginated products |
| `/product/:id` | Public | Product details |
| `/cart` | Public | Shopping cart |
| `/login`, `/register` | Public | Authentication |
| `/shipping`, `/payment`, `/placeorder` | Private | Checkout flow |
| `/order/:id`, `/profile` | Private | Order details, user profile |
| `/admin/productlist` | Admin | Manage products |
| `/admin/userlist` | Admin | Manage users |
| `/admin/orderlist` | Admin | Manage orders |

Navigation uses React Router DOM `Link` with React Bootstrap components via the `as={Link}` prop.

## Setup & Run

Environment variables are configured in the **project root** `.env` file, not inside `frontend/`. Copy `.env.example` to `.env` at the repo root before starting.

From the **project root**:

```bash
# Install all dependencies
npm install
npm install --prefix frontend

# Run frontend and backend together (recommended)
npm run dev
```

Frontend only (requires the backend API running on port `5001`):

```bash
npm run client
```

From this directory:

```bash
npm install
npm start
```

- Development URL: [http://localhost:3000](http://localhost:3000)
- API proxy: `http://localhost:5001` (configured in `package.json`)

### Scripts

| Script | Description |
| ------ | ----------- |
| `npm start` | Start development server |
| `npm run build` | Create production build |
| `npm test` | Run tests |

For production deployment, build from the project root with `npm run build`, then start the server with `NODE_ENV=production npm start`.
