document.addEventListener("DOMContentLoaded", () => {

    // Formulário
    const form = document.getElementById("cadastroForm");

    if (!form) {
        console.error("Formulário não encontrado!");
        return;
    }

    // Campos
    const campos = {
        nome: {
            el: document.getElementById("nome"),
            msg: document.getElementById("error-nome"),
            validar: (v) => v.trim().split(" ").length >= 2 && v.trim().length > 5
        },

        email: {
            el: document.getElementById("email"),
            msg: document.getElementById("error-email"),
            validar: (v) => /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v)
        },

        password: {
            el: document.getElementById("password"),
            msg: document.getElementById("error-password"),
            validar: (v) => v.length >= 6
        },

        matricula: {
            el: document.getElementById("matricula"),
            msg: document.getElementById("error-matricula"),
            validar: (v) => /^\d+$/.test(v) && v.trim().length >= 4
        },

        curso: {
            el: document.getElementById("curso"),
            msg: document.getElementById("error-curso"),
            validar: (v) => v.trim() !== ""
        },

        serie: {
            el: document.getElementById("serie"),
            msg: document.getElementById("error-serie"),
            validar: (v) => v.trim() !== ""
        }
    };

    // Daqui para baixo vem o restante do código
    // (input da matrícula, validação em tempo real,
    // função verificarCampo e o submit)
});