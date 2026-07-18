async function loginAluno(event){
    event.preventDefault();

    const matricula = document.getElementById("matricula").value;

    const res = await fetch("http://localhost:3000/loginAluno", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        credentials: "include",
        body: JSON.stringify({ matricula })
    });

    const data = await res.json();

    if(data.ok){
        window.location.href = "/index2.html";
    } else {
        alert("Login inválido");
    }
}