let product = [];
let cart = [];

let url = "https://fakestoreapi.com/products";
async function loadProduct() {
    let res = await fetch(url);
    product = await res.json();
    displayproduct(product);
}


function displayproduct(productArray) {
    let container = document.getElementById("productList");
    container.innerHTML = "";

    for (let code of productArray) {
        let div = document.createElement("div");
        div.className = "product";
        div.innerHTML = `
    <img src="${code.image}" alt="${code.title}">
    <h3>${code.title}</h3>
    <p>$${code.price.toFixed(2)}</p>
    <button onclick="addToCart(${code.id})">Add to Cart</button>`;
        container.appendChild(div);
    }
}

function addToCart(id) {
    let selected = product.find(p => p.id === id); // fix variable
    cart.push(selected);
    updateCart();
}


document.getElementById("search").addEventListener("input", (e) => {
    let keyword = e.target.value.toLowerCase();
    let filtered = product.filter(p =>
        p.title.toLowerCase().includes(keyword) ||
        p.category.toLowerCase().includes(keyword)
    );
    displayproduct(filtered);
});

function updateCart() {
    document.getElementById("cartCount").innerText = cart.length;
    let total = cart.reduce((sum, item) => sum += item.price, 0);
    document.getElementById("cartTotal").innerText = total.toFixed(2);
}



function removeproduct(id) {
    let index = cart.findIndex(p => p.id === id);
    if (index !== -1) {
        cart.splice(index, 1);
    }
    updateCart();
}
loadProduct();