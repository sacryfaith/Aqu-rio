const canvas = document.getElementById("aquario");
const ctx = canvas.getContext("2d");
ctx.imageSmoothingEnabled = false;

const botaoAdicionar = document.getElementById("adicionarPeixe");
const galeriaPeixes = document.getElementById("galeriaPeixes");
const listaPeixes = document.getElementById("listaPeixes");

botaoAdicionar.addEventListener("click", function(){
    galeriaPeixes.style.display = "block";
});
//Desenha o fundo do aquário e deixa a imagem nas dimensões corretas, centralizada, sem distorção e cobrindo toda a tela
const fundo = new Image();

fundo.src = "Imagens/fundoDoAquario.jpg";
//////////////////////////////////////////////////////////////////////////////////////////////////////////////////////


//Objetos de cada peixe, que contém suas coordanas no spritesheet
const linha1 = {sy: 25, height: 143};
const linha2 = {sy: 186, height: 180};
const linha3 = {sy: 367, height: 146};
const linha4 = {sy: 525, height: 138};
const linha5 = {sy: 678, height: 140};
const linha6 = {sy: 828, height: 160};

const peixePalhaco = {nome: "Peixe-palhaço", sx: 0, sy: 25, width: 256, height: 140};

const peixeAzul = {nome: "Peixe azul", sx: 768, sy: 25, width: 256, height: 143};

const peixeAnjo = {nome: "Peixe anjo", sx: 0, sy: 186, width: 256, height: 185};

const peixeVermelho = {nome: "Peixe vermelho", sx: 768, sy: 186, width: 256, height: 185};

const peixeDourado = {nome: "Peixe dourado", sx: 0, sy: 367, width: 256, height: 146};

const peixeKoi = {nome: "Koi", sx: 768, sy: 367, width: 256, height: 143};

const peixeTetra = {nome: "Tetra", sx: 0, sy: 525, width: 256, height: 135};

const peixeBaiacu = {nome: "Baiacu", sx: 768, sy: 525, width: 256, height: 135};

const peixeListradoRox = {nome: "Peixe listrado roxo", sx: 0, sy: 678, width: 256, height: 140};

const peixeListradoAm = {nome: "Peixe listrado amarelo", sx: 768, sy: 678, width: 256, height: 137};

const peixeGuppy = {nome: "Guppy", sx: 0, sy: 828, width: 256, height: 160};

const peixeBeta = {nome: "Peixe beta", sx: 768, sy: 828, width: 256, height: 160};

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
        criarGaleria();
        atualizarAquario();
    }
}

fundo.onload = function() {
    fundoCarregado = true;
    iniciarAquario();
};

spritePeixes1.onload = function() {
    console.log("Largura:", spritePeixes1.naturalWidth);
    console.log("Altura:", spritePeixes1.naturalHeight);
    
    peixesCarregados = true;
    iniciarAquario();
};


const framesPeixe = [0, 256, 512]

//Galeria que mostra os peixes disponíveis para o usuário escolher

function criarGaleria() {
    for (let especie of especies) {
        const miniatura = document.createElement("canvas");
        miniatura.width = 100;
        miniatura.height = 70;
        const miniCtx = miniatura.getContext("2d");
        miniCtx.drawImage(
            spritePeixes1,
            Math.round(especie.sx),
            Math.round(especie.sy),
            250,
            165,
            0,
            0,
            miniatura.width,
            miniatura.height
        );
        listaPeixes.appendChild(miniatura);
        miniatura.addEventListener("click", function() {
            console.log("Peixe escolhido:", especie.nome);
        });
    }
}

//////////////////////////////////////////////////////////////////////////////////////////////////////////////////////
