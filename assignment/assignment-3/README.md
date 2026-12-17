# Assignment 3 - making the Outfitters clone work

Same reference site as Assignment 2: Outfitters - https://outfitters.com.pk/

This is my Assignment 2 site (Bootstrap, same look) with plain JavaScript added. No frameworks, no jQuery.

## How to run it

Open the `assignment-3` folder with VS Code and start it with **Live Server**, then open `index.html`.
Double-clicking the file does not work, because `fetch()` is blocked for files opened straight from the disk.
The `images/` folder from Assignment 2 has to be inside `assignment-3/` too. An internet connection is needed for Bootstrap.

## Files

- `index.html` - home page. The product grids are empty in the HTML and get filled by `products.js`
- `product.html` - product page. Opens with `product.html?id=denim-4` and fills itself from the JSON
- `cart.html` - the cart page
- `checkout.html` - checkout form and order summary
- `products.json` - all 21 products (id, name, price, image, colours, sizes, description, section)
- `cart.js` - the cart itself, used by every page
- `products.js` - loads `products.json` with `fetch` and draws the grids and the product page
- `cart-page.js` - draws the cart page
- `checkout.js` - checkout form validation
- `style.css` - my styles on top of Bootstrap

## What it does

**Add to Cart.** Clicking the button on any card adds the product to the cart array, and the number on the bag icon in the header goes up. The same product (and size) twice becomes one line with quantity 2. The product page also asks for a size and a quantity first.

**Cart page.** Lists every item with its size, price, quantity buttons (or type a number), a Remove button, the line total and the order total. The list, the count and the total are built with `map`, `filter` and `reduce`, nothing is hard coded. An empty cart shows a message.

**Cart across pages.** The cart is an array in memory, and each change is also saved in `localStorage`, otherwise it would be lost when moving from the home page to the cart page.

**Checkout validation.** The form uses `novalidate` and `checkout.js` checks every field with a regular expression when you leave it and when you press Place order. A wrong field gets a red border and a message, and the form is not submitted (`preventDefault`).

| Field | Pattern | Accepts |
|-------|---------|---------|
| Name | `/^[A-Za-z][A-Za-z\s.'-]{2,49}$/` | letters, spaces, `.` `'` `-`, 3 to 50 characters |
| Email | `/^[A-Za-z0-9._%+-]+@[A-Za-z0-9-]+(\.[A-Za-z0-9-]+)*\.[A-Za-z]{2,}$/` | name@example.com |
| Phone | `/^(\+92\|0)3\d{2}-?\d{7}$/` | 0300-1234567, 03001234567, +923001234567 |
| Address | `/^[A-Za-z0-9\s,.#\/-]{10,120}$/` | 10 to 120 characters |

After a valid submit the cart is cleared and a thank-you message is shown (there is no server, so nothing is sent anywhere).

**Products from JSON.** The product cards are not in the HTML any more. `products.js` calls `fetch('products.json')`, and `filter`/`map` turn the data into cards for each section. If the file cannot be loaded, the page shows a message instead of an empty gap.
