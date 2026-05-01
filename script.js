const input = document.querySelector("input");
const botao = document.querySelector("button");
const lista = document.getElementById("lista-problemas");

botao.addEventListener("click", function () {
    const texto = input.value;

    if (texto !== "") {
        const novoItem = document.createElement("p");
        novoItem.textContent = texto;

        lista.appendChild(novoItem);

        input.value = "";
    }
});