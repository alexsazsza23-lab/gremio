async function checkAuth(){

    const res = await fetch("http://localhost:3000/auth", {
        credentials: "include"
    });

    const data = await res.json();

    if(!data.logged){
        window.location.href = "/loginAluno.html";
    }
}

checkAuth();