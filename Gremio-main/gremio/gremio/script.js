function loginEmail() {
    const email = document.getElementById("email")?.value;
    const senha = document.getElementById("senha")?.value;

    if (!email || !senha) {
        alert("Preencha email e senha");
        return;
    }

    alert("Login realizado!");
    window.location.href = "index.html";
}

function cadastrar() {
    const nome = document.getElementById("nome")?.value;
    const email = document.getElementById("email")?.value;
    const senha = document.getElementById("senha")?.value;

    if (!nome || !email || !senha) {
        alert("Preencha todos os campos");
        return;
    }

    alert("Cadastro realizado!");
    window.location.href = "login.html";
}

function irCadastro() {
    window.location.href = "cadastro.html";
}

function irLogin() {
    window.location.href = "login.html";
}