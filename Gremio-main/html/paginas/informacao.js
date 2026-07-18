function mostrarAluno() {

    const matricula = document.getElementById("matriculaBusca").value.trim();

    const alunos = document.querySelectorAll("ul li");

    const resultado = document.getElementById("resultadoAluno");

    resultado.innerHTML = "";

    for (let aluno of alunos) {

        const matriculaOculta = aluno.querySelector("span").textContent;

        if (matriculaOculta === matricula) {

            resultado.innerHTML = `
                <h4>Aluno encontrado</h4>
                <p>${aluno.innerText}</p>
            `;

            return;
        }
    }

    resultado.innerHTML = "<p>Aluno não encontrado.</p>";
}