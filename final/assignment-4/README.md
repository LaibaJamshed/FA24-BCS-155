# Assignment 4 - the Outfitters clone with Express and MongoDB

Reference site: Outfitters - https://outfitters.com.pk/

The whole website now runs on **Express**: it serves the pages (EJS templates), the CSS, scripts and images, and the REST API.
Live Server is no longer needed.

## How to run it

You need Node.js (18 or newer) and MongoDB running on your computer. Open a terminal in this folder:

```
npm install        # installs the packages (first time only)
npm run seed       # puts the 21 products into the database (first time only)
npm start
```

Then open **http://localhost:3000** in the browser.

Put the images in `public/images/` (the names are listed in `IMAGES.md`). An internet connection is needed for Bootstrap.

## Pages

| URL | Template |
|-----|----------|
| `/` | `views/index.ejs` |
| `/product/:id` | `views/product.ejs` |
| `/cart` | `views/cart.ejs` |
| `/checkout` | `views/checkout.ejs` |
| `/login` | `views/login.ejs` |
| `/register` | `views/register.ejs` |

The home and product pages are rendered on the server with data from MongoDB. The cart and the login are kept in the
browser (`localStorage`), so those parts are handled by the scripts in `public/js`.

## Folders

- `server.js` - starts Express and connects to MongoDB
- `routes/` - `pages.js` (the website), `products.js`, `auth.js`, `orders.js` (the API)
- `views/` - the EJS templates; `views/partials/` holds the header, footer, newsletter and product card
- `public/` - `css/`, `js/` and `images/`
- `models/`, `middleware/` - database models, request logger and token check
- `seed.js`, `seedProducts.json` - one-time import of the products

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

