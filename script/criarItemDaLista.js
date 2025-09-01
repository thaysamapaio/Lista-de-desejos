// Exporta a constante 'inputItem' para uso externo
export const inputItem = document.getElementById("input-item");

let contador = 0;

// Exporta a função para criar um novo item na lista
export function criarItemDaLista() {
    if (inputItem.value === "") {
        alert("Por favor, insira um item!");
        return;
    }

    const itemDaLista = document.createElement("li");
    const containerItemDaLista = document.createElement("div");
    containerItemDaLista.classList.add("lista-item-container");

    const nomeItem = document.createElement("p");
    nomeItem.innerText = inputItem.value;

    const inputCheckBox = document.createElement("input");
    inputCheckBox.type = "checkbox";
    inputCheckBox.id = "checkbox-" + contador++;

    // Risco do texto ao clicar no checkbox
    inputCheckBox.addEventListener("click", function () {
        nomeItem.style.textDecoration = inputCheckBox.checked ? "line-through" : "none";
    });

    containerItemDaLista.appendChild(inputCheckBox);

    // Botão de excluir
    const botao = document.createElement("button");
    botao.classList.add("botao-excluir");
    botao.style.cursor = "pointer";

    const iconeExcluir = document.createElement("i");
    iconeExcluir.className = "bi bi-trash";

    botao.appendChild(iconeExcluir);
    containerItemDaLista.appendChild(botao);

    // Evento de excluir
    botao.addEventListener("click", function () {
        const confirmacao = confirm("Deseja realmente excluir este item?");
        if (confirmacao) {
            itemDaLista.remove();
        }
    });

    containerItemDaLista.appendChild(nomeItem);
    itemDaLista.appendChild(containerItemDaLista);

    return itemDaLista;
}
