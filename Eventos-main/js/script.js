const btn = document.getElementById("btn");

function alteraFundo() {
    const fundo = document.body;
    fundo.style.backgroundColor = fundo.style.backgroundColor === "black" ? "red" : "black";
}


btn.addEventListener("click", () => {
    alert("VC clicou");
})

const quad = document.querySelector(".quad");

let valor = 0;
let valorY = 0;

document.addEventListener("keydown", function (e) {
    console.log(e.key);

    if (e.key === "ArrowLeft") {
        valor -= 10;
        quad.style.left = valor + "px";
    } else if (e.key === "ArrowRight") {
        valor += 10;
        quad.style.left = valor + "px";
    } else if (e.key === "ArrowUp") {
        valorY -= 10;
        quad.style.top = valorY + "px";
    } else if (e.key === "ArrowDown") {
        valorY += 10;
        quad.style.top = valorY + "px";
    }

    alteraFundo();
})
