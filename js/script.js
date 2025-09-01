// --- 1. SELEÇÃO DOS ELEMENTOS DO HTML ---
// Pega os elementos da página e guarda em variáveis para podermos manipulá-los.
const gameContainer = document.querySelector(".container");
const userResult = document.querySelector(".userResult img");
const cpuResult = document.querySelector(".cpuResult img");
const result = document.querySelector(".result");
const opcoesImagens = document.querySelectorAll(".opcoes");

// --- 2. LÓGICA PRINCIPAL DO JOGO ---
// Adiciona um "ouvinte" de clique para cada imagem de opção (Pedra, Papel, Tesoura).
opcoesImagens.forEach((image, index) => {
    image.addEventListener("click", (e) => {
        // --- AÇÕES IMEDIATAS (Acontecem no exato momento do clique) ---

        // Adiciona um destaque visual na imagem que o jogador escolheu.
        image.classList.add("active");

        // Remove o destaque das outras opções para garantir que só uma esteja ativa.
        opcoesImagens.forEach((image2, index2) => {
            if (index !== index2) {
                image2.classList.remove("active");
            }
        });

        // Inicia a animação de "processamento".
        gameContainer.classList.add("start");

        // Limpa o resultado anterior para a nova rodada.

        // **EFEITO VISUAL**: Define as duas mãos como PEDRA durante a animação.
        // Isso acontece instantaneamente e dura 2.5 segundos.
        userResult.src = cpuResult.src = "img/maoPedra.png";

        result.textContent = "Aguarde...";

        // --- AÇÕES ATRASADAS (Acontecem DEPOIS da animação) ---
        // Cria uma pausa de 2.5 segundos antes de revelar o resultado.
        setTimeout(() => {

            // Para a animação de "processamento".
            gameContainer.classList.remove("start");

            // --- JOGADA DO USUÁRIO ---
            // Pega o caminho da imagem que o usuário realmente clicou.
            let imageSrc = e.target.querySelector("img").src;
            // Atualiza a imagem do usuário para mostrar sua escolha real.
            userResult.src = imageSrc;

            // --- JOGADA DO COMPUTADOR ---
            // Gera um número aleatório (0, 1 ou 2).
            let randomNumber = Math.floor(Math.random() * 3);
            // Define o array de imagens possíveis para o computador.
            let cpuImages = ["img/maoPedra.png", "img/maoPapel.png", "img/maoTesoura.png"];
            // Usa o número aleatório para escolher e mostrar a imagem do computador.
            cpuResult.src = cpuImages[randomNumber];

            // --- CÁLCULO DO VENCEDOR ---
            // Converte as jogadas em valores lógicos ("PE", "P", "T").
            let cpuValue = ["PE", "P", "T"][randomNumber];
            let userValue = ["PE", "P", "T"][index];

            // Objeto com todos os resultados possíveis.
            let outcomes = {
                "PEPE": "Draw", "PEP": "BOT", "PET": "YOU",
                "PPE": "YOU", "PP": "Draw", "PT": "BOT",
                "TPE": "BOT", "TP": "YOU", "TT": "Draw"
            };

            // Combina as jogadas (ex: "PET") para encontrar o resultado no objeto.
            let outComeValue = outcomes[userValue + cpuValue];

            // --- EXIBIÇÃO DO RESULTADO FINAL ---
            // Mostra a mensagem correta com base no vencedor.
            if (outComeValue === "YOU") {
                result.textContent = "Você Venceu!";
            } else if (outComeValue === "BOT") {
                result.textContent = "O PC Venceu!";
            } else {
                result.textContent = "Empate!";
            }
        }, 2500); // 2500 milissegundos = 2.5 segundos
    });
});