// SEARCH
function searchProduct(){

    let input = document
        .getElementById("searchInput")
        .value
        .toLowerCase();

    let products = document.querySelectorAll(".product-card");

    products.forEach(product => {

        let name = product
            .getAttribute("data-name")
            .toLowerCase();

        if(name.includes(input)){

            product.style.display = "block";

        }else{

            product.style.display = "none";

        }

    });

}

// ADD TO CART
function addToCart(name, price){

    let cart = JSON.parse(localStorage.getItem("cart")) || [];

    let found = cart.find(item => item.name === name);

    if(found){

        found.quantity++;

    }else{

        cart.push({
            name: name,
            price: parseInt(price.replace(/[^0-9]/g,"")),
            quantity: 1
        });

    }

    localStorage.setItem("cart", JSON.stringify(cart));

    alert("Đã thêm vào giỏ hàng!");

}

// GO TO CART
function goToCart(){

    window.location.href = "cart.html";

}

// WISHLIST
function addWishlist(name){

    let wishlist = JSON.parse(localStorage.getItem("wishlist")) || [];

    wishlist.push(name);

    localStorage.setItem("wishlist", JSON.stringify(wishlist));

    alert("Đã thêm vào wishlist!");

}

// DARK MODE
function toggleDarkMode(){

    document.body.classList.toggle("dark");

}

// FLASH SALE
let time = 3600;

setInterval(() => {

    let minutes = Math.floor(time / 60);

    let seconds = time % 60;

    let countdown = document.getElementById("countdown");

    if(countdown){

        countdown.innerText =
        `Flash Sale kết thúc sau: ${minutes}:${seconds}`;

    }

    time--;

},1000);
function toggleDarkMode() {
    document.body.classList.toggle("dark");
}