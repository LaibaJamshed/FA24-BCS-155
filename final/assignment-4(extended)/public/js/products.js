// products.js - the Add to Cart buttons
// Express already puts the products in the page, so this file only handles the clicks.
// Each button carries its product's details in data- attributes.

function productFrom(button) {
    const { id, name, price, image } = button.dataset;
    return { id, name, price: Number(price), image };
}


// Add to Cart buttons on the product cards (home page)
document.querySelectorAll('.add-to-cart').forEach(button => {
    button.addEventListener('click', () => {
        addToCart(productFrom(button));

        button.textContent = 'Added!';
        setTimeout(() => {
            button.textContent = 'Add to Cart';
        }, 800);
    });
});


// the product page: a size has to be chosen first
const addButton = document.getElementById('addToCartBtn');

if (addButton) {
    const sizeError = document.getElementById('sizeError');
    const addedMessage = document.getElementById('addedMessage');

    document.querySelectorAll('input[name="size"]').forEach(radio => {
        radio.addEventListener('change', () => {
            sizeError.hidden = true;
        });
    });

    addButton.addEventListener('click', () => {
        const chosenSize = document.querySelector('input[name="size"]:checked');

        if (!chosenSize) {
            sizeError.hidden = false;
            addedMessage.hidden = true;
            return;
        }

        const qty = Number(document.getElementById('quantity').value);
        addToCart(productFrom(addButton), qty, chosenSize.value);
        addedMessage.hidden = false;
    });
}
