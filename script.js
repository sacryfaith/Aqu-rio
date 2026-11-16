const canvas = document.getElementById("aquario");
const ctx = canvas.getContext("2d");
ctx.imageSmoothingEnabled = false;

        //Desenha o fundo do aquário e deixa a imagem nas dimensões corretas, centralizada, sem distorção e cobrindo toda a tela
const fundo = new Image();
fundo.onload = function(){
    ctx.imageSmoothingEnabled = false;
        const escala = Math.max(
            canvas.width / fundo.width,
            canvas.height / fundo.height
        );
        const largura = fundo.width * escala;
        const altura = fundo.height * escala;

        const x = (canvas.width - largura) / 2;
        const y = (canvas.height - altura) / 2;
        ctx.drawImage(fundo, x, y, largura, altura);
    };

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

// Carregamento do spritesheet
const spritePeixes1 = new Image();
spritePeixes1.src = "Imagens/spritePeixes1.png";
spritePeixes1.onload = function() {
    desenharPeixe();
};

//Variáveis para controlar a posição, velocidade e direção do peixe-palhaço
let posX = 100;
let posY = 100;
let velocidade = 0.7;
let direcao = 1;

// Função para desenhar o peixe-palhaço e que faz ele virar de um lado para o outro quando chega nas bordas do canvas

function desenharPeixe() {
    ctx.save();

    if (direcao === -1) {
        ctx.scale(-1, 1);

        ctx.drawImage(
            spritePeixes1,
            peixePalhaco.sx,
            peixePalhaco.sy,
            peixePalhaco.width,
            peixePalhaco.height,
            -posX - 100,
            posY,
            100,
            60
        );
    } else {
        ctx.drawImage(
            spritePeixes1,
            peixePalhaco.sx,
            peixePalhaco.sy,
            peixePalhaco.width,
            peixePalhaco.height,
            posX,
            posY,
            100,
            60
        );
    }

    ctx.restore();
}

//Animação do peixe que faz ele andar
function animar() {
    // Limpa o Canvas
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    // Atualiza a posição do peixe
    posX += velocidade;
    // Verifica se chegou à borda direita
    if (posX + 100 >= canvas.width) {
        velocidade = -0.7;
        direcao = -1;
    }
    // Verifica se chegou à borda esquerda
    if (posX <= 0) {
        velocidade = 0.7;
        direcao = 1;
    }
    // Desenha o fundo
    ctx.drawImage(fundo, 0, 0, canvas.width, canvas.height);
    // Desenha o peixe
    desenharPeixe();
    // Solicita o próximo quadro
    requestAnimationFrame(animar);
}

let fundoCarregado = false;
let peixesCarregados = false;

function iniciarAquario() {
    if (fundoCarregado && peixesCarregados) {
        animar();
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

