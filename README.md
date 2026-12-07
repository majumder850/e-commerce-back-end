# E-commerce Backend API

A REST API for the Denims FX e-commerce frontend, built with Node.js, Express 5, MongoDB, and Mongoose.

## Features

- Product and category browsing.
- User registration with bcrypt password hashing and JWT login.
- Authenticated cart, wishlist, address, and order operations.
- Server-calculated order totals using current database product prices.
- User ownership checks for private resources.
- Administrator-only product/category creation and order status changes.
- Request validation, rate limiting, security headers, and restricted CORS.

## Technology

- Node.js 20+
- Express 5
- MongoDB and Mongoose
- bcryptjs and JSON Web Tokens
- Helmet, express-rate-limit, CORS, dotenv

## Run Locally

```bash
git clone https://github.com/majumder850/e-commerce-back-end.git
cd e-commerce-back-end
npm install
```

Create a local `.env` file using `.env.example` as a template:

```env
MONGODB=mongodb+srv://<username>:<password>@<cluster>/<database>
JWT_SECRET=replace-with-a-long-random-secret-of-at-least-32-characters
CLIENT_ORIGIN=http://localhost:3000
PORT=5000
```

Generate a secret with a secure password generator or `openssl rand -base64 48`. Do not commit the real `.env` file.

Start the API:

```bash
npm run dev
```

The API runs at `http://localhost:5000`. Health check: `GET /api/health`.

## Authentication

Register:

```http
POST /api/users/register
Content-Type: application/json

{
  "name": "Your Name",
  "email": "you@example.com",
  "password": "at-least-8-characters"
}
```

Login:

```http
POST /api/users/login
Content-Type: application/json

{
  "email": "you@example.com",
  "password": "your-password"
}
```

A successful login returns a JWT at `data.token` (also at the top-level `token`) and a safe user object. Send the token on protected requests:

```http
Authorization: Bearer <JWT>
```

Passwords are hashed using bcrypt. Existing legacy accounts with plain-text passwords are upgraded to bcrypt when they next log in successfully. This is a transition measure; rotate any credentials that may have been exposed in source control.

## API Routes

Base path: `/api`.

| Resource | Method and endpoint | Access |
|---|---|---|
| Products | `GET /products`, `GET /products/:productId` | Public |
| Products | `POST /products` | Admin |
| Categories | `GET /categories`, `GET /categories/:categoryId` | Public |
| Categories | `POST /categories` | Admin |
| Users | `POST /users/register`, `POST /users/login` | Public |
| Users | `GET /users/:userId` | Authenticated |
| Cart | `/cart/*` | Authenticated owner |
| Wishlist | `/wishlist/*` | Authenticated owner |
| Addresses | `/addresses/*` | Authenticated owner |
| Orders | Create/list/view own orders | Authenticated owner |
| Orders | `PUT /orders/:orderId/status` | Admin |

Order creation uses the authenticated user's saved cart and verifies that the shipping address belongs to that user. The API calculates the total from current product prices; client-supplied prices and totals are not accepted. Cash on Delivery is the only enabled payment method. No real card payments are processed.

## Administrator Setup

New registrations always receive the `user` role; clients cannot choose their own role. To grant administrator access, use MongoDB Atlas or a trusted database administration tool to update the intended account's `role` field to `admin`. Never expose an endpoint that lets users promote themselves.

## Deployment Configuration

Set these environment variables in the hosting platform:

- `MONGODB`: MongoDB connection string.
- `JWT_SECRET`: private random secret, at least 32 characters.
- `CLIENT_ORIGIN`: exact frontend origin, e.g. `https://your-frontend-domain.example`.
- `PORT`: generally supplied by the hosting platform.

The frontend should set `REACT_APP_API_URL` to the deployed API base URL ending in `/api`. Configure the exact frontend origin in `CLIENT_ORIGIN`.

## Related Frontend

[Denims FX React Frontend](https://github.com/majumder850/E-commerce-Project)

## Security Notes

- Never commit `.env` files, database connection strings, JWT secrets, or other credentials.
- Rotate secrets that were ever committed to a public repository. Removing a file from the latest commit does not remove it from Git history.
- Before production use, add automated tests, inventory/stock handling, payment-gateway integration, and transactional order/cart handling.

## Author

**Debojyoti Majumder** · [GitHub](https://github.com/majumder850)
