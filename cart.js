const cartContainer = document.getElementById("cartContainer");

let cart = JSON.parse(localStorage.getItem("cart")) || [];

function renderCart(){

    cartContainer.innerHTML = "";

    if(cart.length === 0){

        cartContainer.innerHTML = "<h2>Giỏ hàng trống</h2>";

        return;

    }

    let total = 0;

    cart.forEach((item,index) => {

        total += item.price * item.quantity;

        cartContainer.innerHTML += `

        <div class="cart-item">

            <div>

                <h2>${item.name}</h2>

                <p>${item.price.toLocaleString()}đ</p>

            </div>

            <div class="quantity-box">

                <button onclick="decrease(${index})">
                    -
                </button>

                <span>${item.quantity}</span>

                <button onclick="increase(${index})">
                    +
                </button>

            </div>

            <button onclick="removeItem(${index})">
                Xóa
            </button>

        </div>

        `;

    });

    cartContainer.innerHTML += `

        <h1 class="total">
            Tổng tiền: ${total.toLocaleString()}đ
        </h1>

        <button class="checkout-btn" onclick="checkout()">
            Thanh toán
        </button>

    `;

}

function removeItem(index){

    cart.splice(index,1);

    localStorage.setItem("cart", JSON.stringify(cart));

    renderCart();

}

function increase(index){

    cart[index].quantity++;

    localStorage.setItem("cart", JSON.stringify(cart));

    renderCart();

}

function decrease(index){

    if(cart[index].quantity > 1){

        cart[index].quantity--;

    }

    localStorage.setItem("cart", JSON.stringify(cart));

    renderCart();

}

function checkout(){

    alert("Thanh toán thành công!");

    localStorage.removeItem("cart");

    location.reload();

}

renderCart();