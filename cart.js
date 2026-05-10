const cartContainer = document.getElementById("cartContainer");

const cart = JSON.parse(localStorage.getItem("cart")) || [];

if(cart.length === 0){

    cartContainer.innerHTML = "<h2>Giỏ hàng trống</h2>";

}else{

    cart.forEach(item => {

        cartContainer.innerHTML += `
            <div class="cart-item">

                <h3>${item.name}</h3>

                <p class="price">${item.price}</p>

            </div>
        `;

    });

}