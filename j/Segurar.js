// Seleciona todos os cartões
const cards = document.querySelectorAll(".card");

// Botões
const btnProximo = document.getElementById("proximo");
const btnAnterior = document.getElementById("anterior");

// Índice da página atual
let paginaAtual = 0;

// Função para mostrar um cartão
function mostrarCard(indice){

    // Remove a classe "ativo" de todos
    cards.forEach(card => {
        card.classList.remove("ativo");
    });

    // Adiciona ao cartão atual
    cards[indice].classList.add("ativo");

    // Habilita ou desabilita os botões
    btnAnterior.disabled = indice === 0;
    btnProximo.disabled = indice === cards.length - 1;

}

// Botão Próximo
btnProximo.addEventListener("click", () => {

    if(paginaAtual < cards.length - 1){

        paginaAtual++;

        mostrarCard(paginaAtual);

    }

});

// Botão Anterior
btnAnterior.addEventListener("click", () => {

    if(paginaAtual > 0){

        paginaAtual--;

        mostrarCard(paginaAtual);

    }

});

// Inicializa a primeira página
mostrarCard(paginaAtual);