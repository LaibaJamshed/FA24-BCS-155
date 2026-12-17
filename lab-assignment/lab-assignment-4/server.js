
const express = require("express");
const app = express();

const products = [
    {
        id: 1,
        name: "Laptop",
        price: 85000
    },
    {
        id: 2,
        name: "Mobile Phone",
        price: 45000
    },
    {
        id: 3,
        name: "Headphones",
        price: 3500
    },
    {
        id: 4,
        name: "Keyboard",
        price: 2500
    },
    {
        id: 5,
        name: "Smart Watch",
        price: 6000
    }
];

app.use(express.static(__dirname));

app.get("/api/products", function(req, res) {
    res.status(200).json(products);
});

app.listen(3000, function() {
    console.log("Server is running on http://localhost:3000");
});
