const btn = document.getElementById("mudaCor");

function alteraFundo() {
    const fundo = document.body;
    fundo.style.backgroundColor = fundo.style.backgroundColor === "black" ? "red" : "black";
}

btn.addEventListener("click", alteraFundo);
