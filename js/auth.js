// =======================
// 👁 SHOW / HIDE PASSWORD
// =======================
const toggleButtons = document.querySelectorAll(".togglePass");

toggleButtons.forEach((button) => {
    button.addEventListener("click", function () {
        const input = this.previousElementSibling;

        if (input.type === "password") {
            input.type = "text";
        } else {
            input.type = "password";
        }
    });
});


// =======================
// 🔐 LOGIN
// =======================
const loginForm = document.querySelector("#loginForm");

loginForm.addEventListener("submit", async function (e) {
    e.preventDefault();

    const username = document.querySelector("#loginUser").value.trim();
    const password = document.querySelector("#loginPass").value.trim();
    const msg = document.querySelector("#loginMsg");

    // VALIDASI
    if (!username || !password) {
        msg.innerText = "Isi semua field";
        msg.style.color = "red";
        return;
    }

    try {
        const response = await fetch("http://localhost:8080/login", {
            method: "POST",
            headers: {
                "Content-Type": "application/json"
            },
            body: JSON.stringify({ username, password })
        });

        const data = await response.json();

        if (data.status === "success") {
            msg.innerText = "Login berhasil!";
            msg.style.color = "green";

            // simpan token
            localStorage.setItem("token", data.token);

            // redirect ke homepage
            setTimeout(() => {
                window.location.href = "index.html";
            }, 1000);

        } else {
            msg.innerText = "Login gagal";
            msg.style.color = "red";
        }

    } catch (error) {
        msg.innerText = "Server error";
        msg.style.color = "red";
    }
});


// =======================
// 📝 REGISTER
// =======================
const registerForm = document.querySelector("#registerForm");

registerForm.addEventListener("submit", async function (e) {
    e.preventDefault();

    const email = document.querySelector("#regEmail").value.trim();
    const username = document.querySelector("#regUser").value.trim();
    const password = document.querySelector("#regPass").value.trim();
    const confirmPassword = document.querySelector("#regConfirm").value.trim();
    const msg = document.querySelector("#regMsg");

    // VALIDASI KOSONG
    if (!email || !username || !password || !confirmPassword) {
        msg.innerText = "Isi semua field";
        msg.style.color = "red";
        return;
    }

    // VALIDASI PANJANG PASSWORD
    if (password.length < 6) {
        msg.innerText = "Password minimal 6 karakter";
        msg.style.color = "orange";
        return;
    }

    // VALIDASI PASSWORD SAMA
    if (password !== confirmPassword) {
        msg.innerText = "Password tidak sama";
        msg.style.color = "red";
        return;
    }

    try {
        const response = await fetch("http://localhost:8080/register", {
            method: "POST",
            headers: {
                "Content-Type": "application/json"
            },
            body: JSON.stringify({ email, username, password })
        });

        const data = await response.json();

        if (data.status === "success") {
            msg.innerText = "Register berhasil!";
            msg.style.color = "green";
        } else {
            msg.innerText = "Register gagal";
            msg.style.color = "red";
        }

    } catch (error) {
        msg.innerText = "Server error";
        msg.style.color = "red";
    }
});