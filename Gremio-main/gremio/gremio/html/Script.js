function login() {
    const usuario = document.getElementById("usuario")?.value;
    const senha = document.getElementById("senha")?.value;

    const user = JSON.parse(localStorage.getItem("user"));

    if (!user) {
        alert("Você precisa se cadastrar primeiro");
        return;
    }

    if (usuario === user.usuario && senha === user.senha) {
        localStorage.setItem("logado", "ok");
        window.location.href = "index.html";
    } else {
        alert("Login incorreto");
    }
}

function cadastrar() {
    const nome = document.getElementById("nome")?.value;
    const usuario = document.getElementById("usuario")?.value;
    const senha = document.getElementById("senha")?.value;

    if (!nome || !usuario || !senha) {
        alert("Preencha tudo");
        return;
    }

    localStorage.setItem("user", JSON.stringify({ nome, usuario, senha }));

    alert("Cadastro feito!");
    window.location.href = "login.html";
}

function proteger() {
    if (localStorage.getItem("logado") !== "ok") {
        window.location.href = "login.html";
    }
}