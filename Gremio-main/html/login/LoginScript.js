// Toggle da senha (olhinho)
const togglePassword = document.getElementById("togglePassword");
const password = document.getElementById("password");

if (togglePassword && password) {
    togglePassword.addEventListener("click", () => {
        password.type = password.type === "password" ? "text" : "password";
    });
}

// LOGIN
const loginForm = document.getElementById("loginForm");

if (loginForm) {
    loginForm.addEventListener("submit", async (e) => {
        e.preventDefault();

        const email = document.querySelector('input[name="email"]').value;
        const passwordValue = document.querySelector('input[name="password"]').value;

        try {
            const response = await fetch("http://localhost:3000/LoginAluno", {
                method: "POST",
                headers: {
                    "Content-Type": "application/json"
                },
                body: JSON.stringify({
                    email: email,
                    password: passwordValue
                })
            });

            const data = await response.json();

            if (response.ok) {
                alert("Login feito com sucesso!");
                
                // redireciona depois do login
                window.location.href = "home.html";
            } else {
                alert(data.message || "Erro no login");
            }

        } catch (error) {
            console.error(error);
            alert("Erro no servidor");
        }
    });
}