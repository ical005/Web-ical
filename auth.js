let users = JSON.parse(localStorage.getItem("users")) || [];

async function register() {
    const username = regUser.value;
    const password = await hashPassword(regPass.value);
    const photo = regPhoto.value || "https://i.imgur.com/8Km9tLL.png";

    if (users.find(u => u.username === username)) {
        alert("Username sudah ada");
        return;
    }

    users.push({ username, password, photo });
    localStorage.setItem("users", JSON.stringify(users));
    alert("Akun berhasil dibuat");
    location.href = "login.html";
}

async function login() {
    const username = user.value;
    const password = await hashPassword(pass.value);

    const found = users.find(u => u.username === username && u.password === password);
    if (!found) return alert("Login gagal");

    localStorage.setItem("loginUser", username);
    location.href = "index.html";
}

function logout() {
    // Animasi keluar
    document.body.style.transition = "opacity .5s";
    document.body.style.opacity = 0;

    setTimeout(() => {
        localStorage.removeItem("loginUser");
        window.location.href = "login.html";
    }, 500);
}

