# E-commerce Backend API

REST API for an e-commerce application, built with Node.js, Express, MongoDB, and Mongoose.

## Features

- Product and category listing, lookup, and creation.
- User registration, login, and profile lookup.
- Shopping cart retrieval and item management.
- Wishlist retrieval and item management.
- Address creation, listing, updating, and deletion.
- Order creation, user order history, order lookup, and status updates.
- Vercel deployment configuration.

## Technology

- Node.js
- Express 5
- MongoDB
- Mongoose
- CORS
- dotenv

## API Routes

Base path: `/api`

| Resource | Available routes |
|---|---|
| Products | `GET /products`, `GET /products/:productId`, `POST /products` |
| Categories | `GET /categories`, `GET /categories/:categoryId`, `POST /categories` |
| Users | `POST /users/register`, `POST /users/login`, `GET /users/:userId` |
| Cart | `GET /cart/:userId`, `POST /cart`, `PUT /cart`, `DELETE /cart/:userId/:productId` |
| Wishlist | `GET /wishlist/:userId`, `POST /wishlist`, `DELETE /wishlist/:userId/:productId` |
| Addresses | `POST /addresses`, `GET /addresses/:userId`, `PUT /addresses/:addressId`, `DELETE /addresses/:addressId` |
| Orders | `POST /orders`, `GET /orders/user/:userId`, `GET /orders/:orderId`, `PUT /orders/:orderId/status` |

## Run Locally

**Requirements:** Node.js and npm.

```bash
git clone https://github.com/majumder850/e-commerce-back-end.git
cd e-commerce-back-end
npm install
```

Create a local `.env` file in the project root:

```env
MONGODB=your_mongodb_connection_string
PORT=5000
```

Start the API:

```bash
node server.js
```

The server uses port `5000` by default, or the value supplied through `PORT`.

## Security

Never commit `.env` files, database connection strings, access tokens, or other credentials. Use deployment environment variables for production secrets.

## Related Frontend

[ E-commerce React Frontend ](https://github.com/majumder850/E-commerce-Project)

## Author

**Debojyoti Majumder** · [GitHub](https://github.com/majumder850)
