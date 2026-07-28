// Seleciona o botão
const botao = document.getElementById("reiniciar");

// Seleciona todos os elementos animados
const animacoes = document.querySelectorAll(
    ".bola-correta, .bola-errada, .raquete-correta, .raquete-errada"
);

// Reinicia todas as animações
function reiniciarAnimacao() {

    animacoes.forEach(elemento => {

        // Remove a animação
        elemento.style.animation = "none";

        // Força o navegador a atualizar
        elemento.offsetHeight;

        // Volta a animação
        elemento.style.animation = "";

    });

}

// Clique no botão
botao.addEventListener("click", reiniciarAnimacao);

// Opcional: reinicia automaticamente a cada 3 segundos
setInterval(reiniciarAnimacao, 3000);