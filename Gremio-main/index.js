document.addEventListener("DOMContentLoaded", () => {
    const form = document.getElementById("cadastroForm");
    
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
            validar: (v) => v !== ""
        },
        serie: {
            el: document.getElementById("serie"),
            msg: document.getElementById("error-serie"),
            validar: (v) => v !== ""
        }
    };

    // Bloqueia letras no campo de matrícula em tempo real
    campos.matricula.el.addEventListener("input", (e) => {
        e.target.value = e.target.value.replace(/\D/g, "");
    });

    // Aplica validação ao mudar ou digitar nos campos
    Object.keys(campos).forEach(chave => {
        const campo = campos[chave];
        const evento = campo.el.tagName === "SELECT" ? "change" : "input";
        
        campo.el.addEventListener(evento, () => {
            verificarCampo(campo);
        });
    });

    function verificarCampo(campo) {
        const container = campo.el.closest(".input-box");
        if (campo.validar(campo.el.value)) {
            container.classList.remove("erro");
            container.classList.add("sucesso");
            campo.msg.style.display = "none";
            return true;
        } else {
            container.classList.remove("sucesso");
            container.classList.add("erro");
            campo.msg.style.display = "block";
            return false;
        }
    }

    // Validação ao enviar o formulário
    form.addEventListener("submit", (e) => {
        e.preventDefault();
        let formValido = true;

        Object.keys(campos).forEach(chave => {
            const valido = verificarCampo(campos[chave]);
            if (!valido) formValido = false;
        });

        if (formValido) {
            const dadosUsuario = {
                nome: campos.nome.el.value,
                email: campos.email.el.value,
                matricula: campos.matricula.el.value,
                curso: campos.curso.el.value,
                serie: campos.serie.el.value
            };

            // Salva no localStorage do navegador
            localStorage.setItem("gremioViva_usuario", JSON.stringify(dadosUsuario));
            alert("Cadastro realizado com sucesso!");
            form.reset();
z
            // Remove as classes de sucesso após resetar
            Object.keys(campos).forEach(chave => {
                campos[chave].el.closest(".input-box").classList.remove("sucesso");
            });
        }
    });
});