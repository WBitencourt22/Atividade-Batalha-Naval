const prompt = require('prompt-sync')({ sigint: true });

/** Jogo de Batalha Naval 5x5 (3 Navios de 2 posições, 10 Tiros).*/

function iniciarBatalhaNavalTerminal() {
    const TAMANHO = 5;
    const MAX_TIROS = 10;
    const TOTAL_ACERTOS_NECESSARIOS = 6;

    // Inicializa o tabuleiro: '0' = Vazio, '1' = Navio
    let tabuleiro = Array.from({ length: TAMANHO }, () => new Array(TAMANHO).fill('0'));
    let tabuleiroVisivel = Array.from({ length: TAMANHO }, () => new Array(TAMANHO).fill('~')); // '~' = Água
    let tirosRestantes = MAX_TIROS;
    let acertosTotais = 0;
    let naviosPosicionados = 0;

    // --- 1. POSICIONAMENTO AUTOMÁTICO DE NAVIOS ---
    while (naviosPosicionados < 3) {
        const direcao = Math.floor(Math.random() * 2);
        let r, c;
        let podePosicionar = true;

        if (direcao === 0) { // Horizontal
            r = Math.floor(Math.random() * TAMANHO);
            c = Math.floor(Math.random() * (TAMANHO - 1));
        } else { // Vertical
            r = Math.floor(Math.random() * (TAMANHO - 1));
            c = Math.floor(Math.random() * TAMANHO);
        }

        const r2 = direcao === 1 ? r + 1 : r;
        const c2 = direcao === 0 ? c + 1 : c;


        if (tabuleiro[r][c] !== '0' || tabuleiro[r2][c2] !== '0') {
            podePosicionar = false;
        }

        if (podePosicionar) {
            tabuleiro[r][c] = '1';
            tabuleiro[r2][c2] = '1';
            naviosPosicionados++;
        }
    }

    // --- 2. INÍCIO DO JOGO E LOOP DE TIROS ---
    console.log("\n=========================================");
    console.log("🌊 Batalha Naval 5x5 - Terminal Edition!");
    console.log(`Você tem ${MAX_TIROS} tiros para afundar 3 navios.`);
    console.log("Coordenadas vão de 0 a 4 (Linha, Coluna).");
    console.log("=========================================");
    // console.log("Gabarito (não mostre ao jogador):");
    // console.table(tabuleiro); 

    while (tirosRestantes > 0 && acertosTotais < TOTAL_ACERTOS_NECESSARIOS) {
        console.log("\n--- Tabuleiro ---");
        console.table(tabuleiroVisivel);

        console.log(`Tiros Restantes: ${tirosRestantes} | Acertos: ${acertosTotais}/${TOTAL_ACERTOS_NECESSARIOS}`);

        // Pede as coordenadas ao jogador
        const linhaInput = prompt(`Digite a LINHA do tiro (0-4): `);
        const colunaInput = prompt(`Digite a COLUNA do tiro (0-4): `);

        const linha = parseInt(linhaInput);
        const coluna = parseInt(colunaInput);

        // Validação
        if (isNaN(linha) || isNaN(coluna) || linha < 0 || linha >= TAMANHO || coluna < 0 || coluna >= TAMANHO) {
            console.log("\n❌ Coordenada inválida ou fora do tabuleiro. Tente novamente.");
            continue;
        }

        const celula = tabuleiro[linha][coluna];

        if (tabuleiroVisivel[linha][coluna] !== '~') {
            console.log("\n⚠️ Posição já tentada. Tente outra.");
            continue;
        }

        tirosRestantes--;

        // Processa o resultado
        if (celula === '1') {
            tabuleiro[linha][coluna] = 'X';
            tabuleiroVisivel[linha][coluna] = 'X';
            acertosTotais++;
            console.log("\n💥 ACERTOU! 💥");
        } else { // celula === '0'
            tabuleiroVisivel[linha][coluna] = '-';
            console.log("\n💧 ÁGUA! 💧");
        }
    }

    // --- 3. FIM DE JOGO E VERIFICAÇÃO DE VENCEDOR ---
    console.log("\n=========================================");
    console.log("FIM DE JOGO!");
    console.log("Tabuleiro Final Visível:");
    console.table(tabuleiroVisivel);

    if (acertosTotais === TOTAL_ACERTOS_NECESSARIOS) {
        console.log("🌟 **VITÓRIA!** 🌟 Você afundou todos os navios!");
    } else {
        console.log("🚢 **DERROTA!** 🚢 Tiros esgotados. A Máquina vence.");
        console.log(`Faltaram ${TOTAL_ACERTOS_NECESSARIOS - acertosTotais} acertos.`);
    }
    console.log("=========================================");
}

// Inicia o jogo
iniciarBatalhaNavalTerminal();