const canvas = document.getElementById("aquario");
const ctx = canvas.getContext("2d");
ctx.imageSmoothingEnabled = false;

        //Desenha o fundo do aquário e deixa a imagem nas dimensões corretas, centralizada, sem distorção e cobrindo toda a tela
const fundo = new Image();


fundo.src = "Imagens/fundoDoAquario.jpg";
//////////////////////////////////////////////////////////////////////////////////////////////////////////////////////

//Objetos de cada peixe, que contém suas coordanas no spritesheet

const peixePalhaco = {sx: 0, sy: 0, width: 256, height: 170.67};

const peixeAzul = {sx: 768, sy: 0, width: 256, height: 170.67};

const peixeAnjo = {sx: 0, sy: 170.67, width: 256, height: 170.67};

const peixeVermelho = {sx: 768, sy: 170.67, width: 256, height: 170.67};

const peixeDourado = {sx: 0, sy: 341.33, width: 256, height: 170.67};

const peixeKoi = {sx: 768, sy: 341.33, width: 256, height: 170.67};

const peixeTetra = {sx: 0, sy: 512, width: 256, height: 170.67};

const peixeBaiacu = {sx: 768, sy: 512, width: 256, height: 170.67};

const peixeListradoRox = {sx: 0, sy: 682.67, width: 256, height: 170.67};

const peixeListradoAm = {sx: 768, sy: 682.67, width: 256, height: 170.67};

const peixeGuppy = {sx: 0, sy: 853.33, width: 256, height: 170.67};

const peixeBeta = {sx: 768, sy: 853.33, width: 256, height: 170.67};

//////////////////////////////////////////////////////////////////////////////////////////////////////////////////////

const peixe1 = {
    especie: peixePalhaco,
    posX: 100,
    posY: 100,
    velocidade: 0.7,
    direcao: 1,
    frameAtual: 0,
    contadorFrame: 0,
    largura: 100,
    altura: 60
};

const peixe2 = {
    especie: peixeAzul,
    posX: 300,
    posY: 250,
    velocidade: 1,
    direcao: 1,
    frameAtual: 0,
    contadorFrame: 0,
    largura: 100,
    altura: 60
};

const peixes = [peixe1, peixe2];

//////////////////////////////////////////////////////////////////////////////////////////////////////////////////////


//Arrays com os peixes

const especies = [
    peixePalhaco,
    peixeAzul,
    peixeAnjo,
    peixeVermelho,
    peixeDourado,
    peixeKoi,
    peixeTetra,
    peixeBaiacu,
    peixeListradoRox,
    peixeListradoAm,
    peixeGuppy,
    peixeBeta
];
//////////////////////////////////////////////////////////////////////////////////////////////////////////////////////

// Carregamento do spritesheet
const spritePeixes1 = new Image();
spritePeixes1.src = "Imagens/spritePeixes1.png";
//////////////////////////////////////////////////////////////////////////////////////////////////////////////////////

// Função para desenhar o peixe-palhaço e que faz ele virar de um lado para o outro quando chega nas bordas do canvas

function desenharPeixe(peixe) {
    ctx.save();

    if (peixe.direcao === -1) {
        ctx.scale(-1, 1);

        ctx.drawImage(
            spritePeixes1,
            peixe.especie.sx + framesPeixe[peixe.frameAtual],
            peixe.especie.sy,
            peixe.especie.width,
            peixe.especie.height,
            -peixe.posX - peixe.largura,
            peixe.posY,
            peixe.largura,
            peixe.altura
        );
    } else {
        ctx.drawImage(
            spritePeixes1,
            peixe.especie.sx + framesPeixe[peixe.frameAtual],
            peixe.especie.sy,
            peixe.especie.width,
            peixe.especie.height,
            peixe.posX,
            peixe.posY,
            peixe.largura,
            peixe.altura
        );
    }

    ctx.restore();
}
//////////////////////////////////////////////////////////////////////////////////////////////////////////////////////

//Animação do peixe que faz ele andar
function animar(peixe) {
    // Atualiza a posição do peixe
    peixe.posX += peixe.velocidade;
    //contar quantas atualizações da animação aconteceram.
    peixe.contadorFrame += 1;
    //Define quando ele deve mudar de frame 
    if (peixe.contadorFrame >= 35) {
        peixe.frameAtual = (peixe.frameAtual + 1) % framesPeixe.length;
        peixe.contadorFrame = 0;
    }
    // Verifica se chegou à borda direita
    if (peixe.posX + peixe.largura >= canvas.width) {
        peixe.velocidade = -Math.abs(peixe.velocidade);
        peixe.direcao = -1;
    }
    // Verifica se chegou à borda esquerda
    if (peixe.posX <= 0) {
        peixe.velocidade = Math.abs(peixe.velocidade);
        peixe.direcao = 1;
    }
    
}
//////////////////////////////////////////////////////////////////////////////////////////////////////////////////////
//Função que atualiza o aquário, desenhando o fundo e chamando a função de animação do peixe
function atualizarAquario() {
    ctx.clearRect(0, 0, canvas.width, canvas.height);

    ctx.drawImage(fundo, 0, 0, canvas.width, canvas.height);


    // Atualiza e desenha cada peixe
    for (let peixe of peixes) {
        animar(peixe);
        desenharPeixe(peixe);
    }

    requestAnimationFrame(atualizarAquario);
}

//////////////////////////////////////////////////////////////////////////////////////////////////////////////////////

let fundoCarregado = false;
let peixesCarregados = false;

function iniciarAquario() {
    if (fundoCarregado && peixesCarregados) {
        atualizarAquario();
    }
}

fundo.onload = function() {
    fundoCarregado = true;
    iniciarAquario();
};

spritePeixes1.onload = function() {
    peixesCarregados = true;
    iniciarAquario();
};

// Parte do código que faz o loop do sprite

const framesPeixe = [0, 256, 512]

