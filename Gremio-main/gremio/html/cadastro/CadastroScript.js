// =======================
// ALUNO
// =======================

function cadastrarAluno() {
    const nome = document.getElementById("nome")?.value;
    const usuario = document.getElementById("usuario")?.value;
    const senha = document.getElementById("senha")?.value;

    if (!nome || !usuario || !senha) {
        alert("Preencha todos os campos");
        return;
    }

    localStorage.setItem("aluno", JSON.stringify({ nome, usuario, senha }));

    alert("Cadastro do aluno feito!");
    window.location.href = "LoginAluno.html";
}

function loginAluno() {
    const usuario = document.getElementById("usuario")?.value;
    const senha = document.getElementById("senha")?.value;

    const aluno = JSON.parse(localStorage.getItem("aluno"));

    if (!aluno) {
        alert("Nenhum aluno cadastrado");
        return;
    }

    if (usuario === aluno.usuario && senha === aluno.senha) {
        localStorage.setItem("logadoAluno", "true");
        window.location.href = "../index.html";
    } else {
        alert("Usuário ou senha inválidos");
    }
}


// =======================
// GRÊMIO
// =======================

function cadastrarGremio() {
    const nome = document.getElementById("nome")?.value;
    const usuario = document.getElementById("usuario")?.value;
    const senha = document.getElementById("senha")?.value;

    if (!nome || !usuario || !senha) {
        alert("Preencha todos os campos");
        return;
    }

    localStorage.setItem("gremio", JSON.stringify({ nome, usuario, senha }));

    alert("Cadastro do grêmio feito!");
    window.location.href = "LoginGremio.html";
}

function loginGremio() {
    const usuario = document.getElementById("usuario")?.value;
    const senha = document.getElementById("senha")?.value;

    const gremio = JSON.parse(localStorage.getItem("gremio"));

    if (!gremio) {
        alert("Nenhum grêmio cadastrado");
        return;
    }

    if (usuario === gremio.usuario && senha === gremio.senha) {
        localStorage.setItem("logadoGremio", "true");
        window.location.href = "../index.html";
    } else {
        alert("Usuário ou senha inválidos");
    }
}