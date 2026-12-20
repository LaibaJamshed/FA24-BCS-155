# Server - how to run it

This is the backend for the Outfitters clone. It is a REST API made with **Node.js, Express and MongoDB (Mongoose)**.

## What you need

- **Node.js** (version 18 or newer)
- **MongoDB** running on your computer (MongoDB Community Server). The server expects it at `mongodb://127.0.0.1:27017`
  and uses a database called **`outfitters`**. The database and its collections (`products`, `users`, `orders`) are created automatically.

## Steps

Open a terminal in this `server` folder and run:

```
npm install        # installs the packages (only the first time)
npm run seed       # puts the 21 products into the database (only the first time)
npm start          # starts the API on http://localhost:3000
```

You should see `Connected to MongoDB` and `Server running on http://localhost:3000`.
Leave it running, and open the frontend (`index.html` in the folder above) with Live Server.

## Settings (`.env` file)

| Name | What it is |
|------|------------|
| `PORT` | the port the server listens on (3000) |
| `MONGO_URI` | where MongoDB is. Change this if yours is somewhere else (for example a MongoDB Atlas link) |
| `JWT_SECRET` | the secret used to sign the login tokens |

## The API

| Method and URL | Needs login? | What it does | Status codes |
|----------------|--------------|--------------|--------------|
| `GET /api/products` | no | all products | 200 |
| `GET /api/products/:id` | no | one product, for example `/api/products/denim-4` | 200, 404 |
| `POST /api/auth/register` | no | creates an account (password is hashed with bcrypt) | 201, 400, 409 |
| `POST /api/auth/login` | no | checks the password, sends back a token | 200, 400, 401 |
| `POST /api/orders` | **yes** | saves an order for the logged in user | 201, 400, 401, 404 |
| `GET /api/orders` | **yes** | the orders of the logged in user | 200, 401 |

Protected routes need the header `Authorization: Bearer <token>` (the token comes from the login response).

## Files

- `server.js` - starts the server, connects to MongoDB, sets up the middleware and the routes
- `seed.js` and `seedProducts.json` - one-time import of the products (this is the old `products.json`)
- `models/` - what a Product, a User and an Order look like in the database
- `routes/` - `products.js`, `auth.js` and `orders.js`
- `middleware/` - `logger.js` (prints every request) and `auth.js` (checks the token)
