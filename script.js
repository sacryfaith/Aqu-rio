const canvas = document.getElementById("aquario");
const ctx = canvas.getContext("2d");
ctx.imageSmoothingEnabled = false;

const botaoAdicionar = document.getElementById("adicionarPeixe");
const galeriaPeixes = document.getElementById("galeriaPeixes");
const listaPeixes = document.getElementById("listaPeixes");

botaoAdicionar.addEventListener("click", function() {
    galeriaPeixes.style.display = "block";
});

//Desenha o fundo do aquário e deixa a imagem nas dimensões corretas, centralizada, sem distorção e cobrindo toda a tela
const fundo = new Image();

fundo.src = "Imagens/fundoDoAquario.jpg";
//////////////////////////////////////////////////////////////////////////////////////////////////////////////////////


//Objetos de cada peixe, que contém suas coordanas no spritesheet


const peixePalhaco = {nome: "Peixe-palhaço", sx: 0, sy: 24, width: 256, height: 150};

const peixeAzul = {nome: "Peixe azul", sx: 768, sy: 19, width: 256, height: 148};

const peixeAnjo = {nome: "Peixe anjo", sx: 0, sy: 180, width: 256, height: 192};

const peixeVermelho = {nome: "Peixe vermelho", sx: 768, sy: 181, width: 256, height: 176};

const peixeDourado = {nome: "Peixe dourado", sx: 0, sy: 375, width: 256, height: 157};

const peixeKoi = {nome: "Koi", sx: 768, sy: 361, width: 256, height: 151};

const peixeTetra = {nome: "Tetra", sx: 0, sy: 530, width: 259, height: 124};

const peixeBaiacu = {nome: "Baiacu", sx: 768, sy: 519, width: 256, height: 151};

const peixeListradoRox = {nome: "Peixe listrado roxo", sx: 0, sy: 672, width: 256, height: 146};

const peixeListradoAm = {nome: "Peixe listrado amarelo", sx: 768, sy: 673, width: 256, height: 151};

const peixeGuppy = {nome: "Guppy", sx: 0, sy: 839, width: 256, height: 147};

const peixeBeta = {nome: "Peixe beta", sx: 768, sy: 822, width: 256, height: 172};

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
    especie: peixeDourado,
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

function gerarPosicaoLivre() {
    const largura = 100;
    const altura = 60;
    const margem = 20;

    for (let tentativa = 0; tentativa < 100; tentativa++) {
        const x = Math.random() * (canvas.width - largura);
        const y = Math.random() * (canvas.height - altura);

        let sobreposto = false;

        for (let peixe of peixes) {
            if (
                x < peixe.posX + peixe.largura + margem &&
                x + largura + margem > peixe.posX &&
                y < peixe.posY + peixe.altura + margem &&
                y + altura + margem > peixe.posY
            ) {
                sobreposto = true;
                break;
            }
        }

        if (!sobreposto) {
            return { x: x, y: y };
        }
    }

    return null;
}

function criarGaleria() {
    for (let especie of especies) {
        const miniatura = document.createElement("canvas");
        miniatura.width = 100;
        miniatura.height = 70;
        const miniCtx = miniatura.getContext("2d");
        const escala = Math.min(
        miniatura.width / especie.width,
        miniatura.height / especie.height
        );
        const largura = especie.width * escala;
        const altura = especie.height * escala;

        const x = (miniatura.width - largura) / 2;
        const y = (miniatura.height - altura) / 2;

        miniCtx.drawImage(
            spritePeixes1,
            especie.sx,
            especie.sy,
            especie.width,
            especie.height,
            x,
            y,
            largura,
            altura
        );
        listaPeixes.appendChild(miniatura);
        miniatura.addEventListener("click", function() {
        const novoPeixe = {
            especie: especie,
            posX: Math.random() * (canvas.width - 100),
            posY: Math.random() * (canvas.height - 60),
            velocidade: 0.7,
            direcao: 1,
            frameAtual: 0,
            contadorFrame: 0,
            largura: 100,
            altura: 60
        };
        peixes.push(novoPeixe);
        galeriaPeixes.style.display = "none";
        });
    }
}

//////////////////////////////////////////////////////////////////////////////////////////////////////////////////////
