// products.js - gets the products from the backend API with fetch() and builds
// the product grids on the home page and the details on the product page

let products = [];


async function loadProducts() {
    const response = await fetch(`${API_URL}/products`);

    if (!response.ok) {
        throw new Error(`Products could not be loaded (status ${response.status})`);
    }

    return response.json();
}


// one product card for the grids
function productCard({ id, name, fit, price, image, alt, colours }) {
    return `
        <div class="col">
            <article class="product-card" data-id="${id}">
                <a href="product.html?id=${id}"><img src="${image}" alt="${alt}"></a>
                <h3>${name}</h3>
                <p class="meta">${fit}</p>
                <p class="price">${formatPrice(price)}</p>
                <div class="swatches">
                    ${colours.map(colour => `<span class="swatch ${colour}"></span>`).join('')}
                </div>
                <button type="button" class="btn btn-dark btn-sm w-100 add-to-cart" data-id="${id}">Add to Cart</button>
            </article>
        </div>`;
}

// each grid on the page says which section it shows (data-section)
function renderGrids() {
    document.querySelectorAll('.product-grid').forEach(grid => {
        const items = products.filter(product => product.section === grid.dataset.section);
        grid.innerHTML = items.map(productCard).join('');
    });
}


// the product page: product.html?id=denim-4
async function showProductPage() {
    const id = new URLSearchParams(window.location.search).get('id');
    const detail = document.getElementById('productDetail');
    let product;

    if (id) {
        // GET /api/products/denim-4
        const response = await fetch(`${API_URL}/products/${encodeURIComponent(id)}`);

        if (response.status === 404) {
            detail.innerHTML = `
                <p class="mb-3">Sorry, we could not find that product.</p>
                <a href="index.html" class="btn btn-dark">Back to the shop</a>`;
            return;
        }

        if (!response.ok) {
            throw new Error(`Product could not be loaded (status ${response.status})`);
        }

        product = await response.json();
    } else {
        // no id in the address, so show the first product of the list
        const list = await loadProducts();
        product = list[0];
    }

    document.title = `${product.name} | Outfitters`;
    document.getElementById('crumbName').textContent = product.name;

    detail.innerHTML = `
        <div class="row g-4 g-lg-5 align-items-start">

            <div class="col-12 col-md-6">
                <img src="${product.image}" class="product-image" alt="${product.alt}">
            </div>

            <div class="col-12 col-md-6 product-information">

                <p class="text-secondary small mb-2">MEN'S COLLECTION</p>
                <h1 class="h2 mb-3">${product.name}</h1>
                <p class="fs-4 fw-semibold mb-3">${formatPrice(product.price)}</p>
                <p class="text-secondary">${product.description}</p>

                <div class="swatches mb-3">
                    ${product.colours.map(colour => `<span class="swatch ${colour}"></span>`).join('')}
                </div>

                <hr class="my-4">

                <p class="fw-semibold mb-2">Select Size</p>
                <div class="d-flex flex-wrap gap-2 mb-2">
                    ${product.sizes.map(size => `
                        <input type="radio" class="btn-check" name="size" id="size-${size}" value="${size}" autocomplete="off">
                        <label class="btn btn-outline-dark" for="size-${size}">${size}</label>`).join('')}
                </div>
                <p class="text-danger small mb-3" id="sizeError" hidden>Please choose a size first.</p>

                <label for="quantity" class="form-label fw-semibold mt-2">Quantity</label>
                <select id="quantity" class="form-select mb-4" style="max-width: 120px;">
                    <option value="1">1</option>
                    <option value="2">2</option>
                    <option value="3">3</option>
                    <option value="4">4</option>
                    <option value="5">5</option>
                </select>

                <button type="button" class="btn btn-dark w-100 py-3" id="addToCartBtn">Add to Cart</button>

                <p class="small mt-3" id="addedMessage" hidden>
                    <i class="bi bi-check-circle me-1"></i>Added to your cart. <a href="cart.html" class="text-decoration-underline">View cart</a>
                </p>

            </div>
        </div>`;

    const sizeError = document.getElementById('sizeError');
    const addedMessage = document.getElementById('addedMessage');

    detail.querySelectorAll('input[name="size"]').forEach(radio => {
        radio.addEventListener('change', () => {
            sizeError.hidden = true;
        });
    });

    document.getElementById('addToCartBtn').addEventListener('click', () => {
        const chosenSize = detail.querySelector('input[name="size"]:checked');

        if (!chosenSize) {
            sizeError.hidden = false;
            addedMessage.hidden = true;
            return;
        }

        const qty = Number(document.getElementById('quantity').value);
        addToCart(product, qty, chosenSize.value);
        addedMessage.hidden = false;
    });
}


// Add to Cart buttons on the cards. The cards are created by JavaScript, so
// one listener on the document handles all of them (event delegation).
document.addEventListener('click', event => {
    const button = event.target.closest('.add-to-cart');

    if (!button) {
        return;
    }

    const product = products.find(item => item.id === button.dataset.id);

    if (!product) {
        return;
    }

    addToCart(product);

    button.textContent = 'Added!';
    setTimeout(() => {
        button.textContent = 'Add to Cart';
    }, 800);
});


async function init() {
    const grids = document.querySelectorAll('.product-grid');
    const detail = document.getElementById('productDetail');

    try {
        if (grids.length) {
            products = await loadProducts();
            renderGrids();
        }

        if (detail) {
            await showProductPage();
        }
    } catch (error) {
        console.error(error);

        const message = `<p class="grid-message col-12 text-danger">Sorry, the products could not be loaded.
            Make sure the server is running (npm start in the server folder) and try again.</p>`;

        grids.forEach(grid => {
            grid.innerHTML = message;
        });

        if (detail) {
            detail.innerHTML = message;
        }
    }
}

init();
