# Assignment 4 - the Outfitters clone with a real backend

Same reference site as Assignment 2: Outfitters - https://outfitters.com.pk/

The pages are the ones from Assignment 3. The difference is that the products now come from a real database through a REST API,
and there are user accounts with login.

## How to run it

1. Start MongoDB on your computer.
2. Start the backend. The steps are in `server/README.md` (`npm install`, `npm run seed`, `npm start`).
3. Open this folder with VS Code and start **Live Server**, then open `index.html`.

The `images/` folder from Assignment 2 has to be inside this folder. An internet connection is needed for Bootstrap.

## What changed from Assignment 3

- `products.json` is gone from the frontend. The products are stored in MongoDB, and `products.js` loads them with
  `fetch('http://localhost:3000/api/products')`. The product page uses `GET /api/products/:id`.
- `login.html` and `register.html` are new. Passwords are hashed with bcrypt on the server. After logging in, the server sends a token (JWT),
  which is kept in `localStorage` and sent with the order request.
- Checkout: the same regular expression checks as before, but now **placing an order needs a login**. The order is sent to `POST /api/orders`
  and saved in the database with the logged in user. The server works out the prices itself from the database.
- The account icon in the header goes to the login page and shows the first name when someone is logged in.

## Files

- `index.html`, `product.html`, `cart.html`, `checkout.html`, `login.html`, `register.html` - the pages
- `api.js` - the address of the backend and the login helpers
- `cart.js`, `products.js`, `cart-page.js`, `checkout.js`, `login.js`, `register.js` - one script for each job
- `style.css` - my styles on top of Bootstrap
- `server/` - the backend (see `server/README.md`)
