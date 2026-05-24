// SHOW PASSWORD
function togglePassword(){

    const password = document.getElementById("password");

    if(password.type === "password"){

        password.type = "text";

    }else{

        password.type = "password";

    }

}

// LOGIN
const form = document.getElementById("loginForm");

form.addEventListener("submit", function(e){

    e.preventDefault();

    const username =
        document.getElementById("username").value;

    const password =
        document.getElementById("password").value;

    // lấy tài khoản đã đăng ký
    const savedUser =
        localStorage.getItem("username");

    const savedPass =
        localStorage.getItem("password");

    if(
        username === savedUser &&
        password === savedPass
    ){

        alert("Đăng nhập thành công!");

        window.location.href = "buynow.html";

    }else{

        alert("Sai tài khoản hoặc mật khẩu!");

    }

});