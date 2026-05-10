const registerForm = document.getElementById("registerForm");

registerForm.addEventListener("submit", function(e){

    e.preventDefault();

    const username = document.getElementById("username").value;
    const password = document.getElementById("password").value;
    const confirmPassword = document.getElementById("confirmPassword").value;

    // kiểm tra nhập lại mật khẩu
    if(password !== confirmPassword){

        alert("Mật khẩu nhập lại không đúng!");
        return;

    }

    // lưu tài khoản
    localStorage.setItem("username", username);
    localStorage.setItem("password", password);

    alert("Đăng ký thành công!");

    // quay lại login
    window.location.href = "login.html";

});