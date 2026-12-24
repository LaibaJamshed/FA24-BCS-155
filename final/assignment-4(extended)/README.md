# Web Technologies Lab Final - Outfitters

- **Name:** Laiba Jamshed
- **Roll number:** FA24-BCS-155

## Personal numbers

| Number | Formula (N = 55) | Value |
|---|---|---|
| N | last two digits of the roll number | 55 |
| P (products seeded) | (N mod 5) + 8 | 8 |
| S (products per page) | (N mod 4) + 4 | 7 |
| L (low stock limit) | (N mod 6) + 2 | 3 |

## How to run

You need Node.js and MongoDB. Copy `.env.example` to `.env` and set the values:

| Variable | Meaning |
|---|---|
| `MONGO_URI` | address of the MongoDB database |
| `PORT` | port of the server (3000 if not set) |
| `ADMIN_PASSWORD` | password for the admin panel |
| `SESSION_SECRET` | secret used to sign the session cookie |

```
npm install
npm run seed
npm start
```

Open http://localhost:3000. The admin panel is at http://localhost:3000/admin/login.

## Routes

| Method and URL | What it does |
|---|---|
| `GET /` | home page with search, category filter, sorting and pages |
| `GET /products/:id` | one product, or the "Product not found" page |
| `GET /cart` | shopping cart |
| `GET /admin/login` | admin login form |
| `POST /admin/login` | checks the password and starts the admin session |
| `GET /admin/products` | table of all products (admin) |
| `GET /admin/products/new` | form for a new product (admin) |
| `POST /admin/products` | creates a product (admin) |
| `GET /admin/products/:id/edit` | form to edit a product (admin) |
| `POST /admin/products/:id` | updates a product (admin) |
| `POST /admin/products/:id/delete` | deletes a product (admin) |
| `POST /admin/logout` | destroys the session (admin) |
| any other URL | 404 page |

## Files added or changed

- `app.js` - server, MongoDB connection, sessions, flash messages, 404 and error handlers
- `package.json`, `package-lock.json` - packages and the start and seed scripts
- `.env.example`, `.gitignore` - settings placeholders and ignored files
- `seed.js` - inserts the 8 products
- `models/Product.js` - product schema
- `routes/pages.js` - home, product and cart pages
- `routes/admin.js` - admin login, logout and product management
- `middleware/requireAdmin.js` - protects the admin routes
- `middleware/logger.js` - prints every request
- `views/index.ejs`, `views/product.ejs`, `views/cart.ejs`, `views/message.ejs` - pages
- `views/admin/login.ejs`, `views/admin/products.ejs`, `views/admin/form.ejs` - admin pages
- `views/partials/` - `header.ejs`, `footer.ejs`, `newsletter.ejs`, `product-card.ejs`, `stock-label.ejs`, `admin-bar.ejs`
- `public/css/style.css` - styles, including stock labels and page links
- `public/js/cart.js`, `public/js/cart-page.js`, `public/js/products.js` - cart in the browser
- `public/images/` - images of the site

## AI tools used

Claude (Anthropic).