const canvas = document.getElementById("aquario");
const ctx = canvas.getContext("2d");
ctx.imageSmoothingEnabled = false;
const botaoMenu = document.getElementById("botaoMenu");
const galeriaPeixes = document.getElementById("galeriaPeixes");
const listaPeixes = document.getElementById("listaPeixes");
const menuAquario = document.getElementById("menuAquario");
const opcaoPeixes = document.getElementById("opcaoPeixes");
const fecharGaleria = document.getElementById("fecharGaleria");
const botaoAlimento = document.getElementById("opcaoComida");
const galeriaDecoracoes = document.getElementById("galeriaDecoracoes");
const listaDecoracoes = document.getElementById("listaDecoracoes");
const opcaoDecoracoes = document.getElementById("opcaoDecoracoes");
const fecharGaleriaDecoracoes = document.getElementById("fecharGaleriaDecoracoes");
let galeriaDecoracoesCriada = false;

let fundoCarregado = false;
let peixesCarregados = false;

// Função para carregar imagens
function carregarImagem(caminho, aoCarregar = null) {
    const imagem = new Image();

    imagem.onload = function() {
        console.log(`Imagem carregada: ${caminho}`);

        if (typeof aoCarregar === "function") {
            aoCarregar(imagem);
        }
    };

    imagem.onerror = function() {
        console.error(`Erro ao carregar a imagem: ${caminho}`);
    };

    imagem.src = caminho;

    return imagem;
}

// Imagens principais
const imagemLixeira = carregarImagem("Imagens/lixeira.png");

const imagemDecoracoes = carregarImagem(
    "Imagens/decoracoes.png",
    function() {
        if (
            galeriaDecoracoes.style.display === "block" &&
            !galeriaDecoracoesCriada
        ) {
            criarGaleriaDecoracoes();
        }
    }
);

botaoMenu.addEventListener("click", function() {
    if (menuAquario.style.display === "flex") {
        menuAquario.style.display = "none";
    } else {
        menuAquario.style.display = "flex";
    }
});
opcaoPeixes.addEventListener("click", function() {
    menuAquario.style.display = "none";
    galeriaPeixes.style.display = "block";
});
fecharGaleria.addEventListener("click", function() {
    galeriaPeixes.style.display = "none";
});
opcaoDecoracoes.addEventListener("click", function() {
    menuAquario.style.display = "none";
    galeriaDecoracoes.style.display = "block";

    if (
        !galeriaDecoracoesCriada &&
        imagemDecoracoes.complete &&
        imagemDecoracoes.naturalWidth > 0
    ) {
        criarGaleriaDecoracoes();
    }
});
fecharGaleriaDecoracoes.addEventListener("click", function() {
    galeriaDecoracoes.style.display = "none";
});
botaoAlimento.addEventListener("click", function() {
    modoAlimentacao = !modoAlimentacao;
    menuAquario.style.display = "none";
});
canvas.addEventListener("mousemove", function(event) {
    const retangulo = canvas.getBoundingClientRect();

    mouseX = (event.clientX - retangulo.left) * (canvas.width / retangulo.width);
    mouseY = (event.clientY - retangulo.top) * (canvas.height / retangulo.height);
});
canvas.addEventListener("mouseup", function() {
    redimensionandoDecoracao = false;
    arrastandoDecoracao = false;
});

//Desenha o fundo do aquário e deixa a imagem nas dimensões corretas, centralizada, sem distorção e cobrindo toda a tela
const fundo = carregarImagem(
    "Imagens/fundoDoAquario.jpg",
    function() {
        fundoCarregado = true;
        iniciarAquario();
    }
);
//////////////////////////////////////////////////////////////////////////////////////////////////////////////////////

const imagemRacao = carregarImagem("Imagens/racao.png");

const graosRacao = [];
const racoes = [];
const decoracoes = [];

for (let i = 1; i <= 3; i++) {
    const grao = carregarImagem(`Imagens/grao${i}.png`);
    graosRacao.push(grao);
}

let peixeArrastado = null;
let deslocamentoX = 0;
let deslocamentoY = 0;
let modoAlimentacao = false;
let mouseX = 0;
let mouseY = 0;
let proximoGrao = 0;
let decoracoesColocadas = [];
let decoracaoSelecionada = null;
let modoDecoracao = false;
let redimensionandoDecoracao = false;
let inicioRedimensionamento = null;
let ignorarCliqueAposRedimensionar = false;
let decoracaoEmEdicao = null;
let arrastandoDecoracao = false;
let decoracaoArrastada = null;
let mostrarInstrucoes = true;


canvas.addEventListener("mousemove", function(event) {
    const rect = canvas.getBoundingClientRect();

    mouseX = (event.clientX - rect.left) * (canvas.width / rect.width);
    mouseY = (event.clientY - rect.top) * (canvas.height / rect.height);

    if (redimensionandoDecoracao && decoracaoEmEdicao) {
        const decoracao = decoracaoEmEdicao;

        const xInicial = decoracao.posX - decoracao.largura / 2;
        const yInicial = decoracao.posY - decoracao.altura / 2;

        const novaLargura = Math.max(20, mouseX - xInicial);

        decoracao.largura = novaLargura;
        decoracao.altura = novaLargura * (decoracao.sh / decoracao.sw);

        decoracao.posX = xInicial + decoracao.largura / 2;
        decoracao.posY = yInicial + decoracao.altura / 2;
    }

    if (arrastandoDecoracao && decoracaoEmEdicao) {
        decoracaoEmEdicao.posX = mouseX - deslocamentoX;
        decoracaoEmEdicao.posY = mouseY - deslocamentoY;
    }

    if (peixeArrastado) {
        peixeArrastado.posX = mouseX - deslocamentoX;
        peixeArrastado.posY = mouseY - deslocamentoY;
    }
});

canvas.addEventListener("mousedown", function(event) {
    if (modoAlimentacao || modoDecoracao) return;

    const retangulo = canvas.getBoundingClientRect();

    const mouseX = (event.clientX - retangulo.left) *
                   (canvas.width / retangulo.width);

    const mouseY = (event.clientY - retangulo.top) *
                   (canvas.height / retangulo.height);

    // Verifica se clicou na alça da decoração
    if (decoracaoEmEdicao) {
        const decoracao = decoracaoEmEdicao;

        const x = decoracao.posX + decoracao.largura / 2;
        const y = decoracao.posY + decoracao.altura / 2;

        const tamanhoAlca = 14;

        if (
            mouseX >= x - tamanhoAlca &&
            mouseX <= x + tamanhoAlca &&
            mouseY >= y - tamanhoAlca &&
            mouseY <= y + tamanhoAlca
        ) {
            redimensionandoDecoracao = true;
            return;
        }
    }

    if (decoracaoEmEdicao) {
        const decoracao = decoracaoEmEdicao;

        const x = decoracao.posX - decoracao.largura / 2;
        const y = decoracao.posY - decoracao.altura / 2;

        if (
            mouseX >= x &&
            mouseX <= x + decoracao.largura &&
            mouseY >= y &&
            mouseY <= y + decoracao.altura
        ) {
            arrastandoDecoracao = true;
            decoracaoArrastada = decoracao;

            deslocamentoX = mouseX - decoracao.posX;
            deslocamentoY = mouseY - decoracao.posY;

            return;
        }
    }

    

    // Verifica se clicou em algum peixe
    for (let peixe of peixes) {
        if (
            mouseX >= peixe.posX &&
            mouseX <= peixe.posX + peixe.largura &&
            mouseY >= peixe.posY &&
            mouseY <= peixe.posY + peixe.altura
        ) {
            peixeArrastado = peixe;
            deslocamentoX = mouseX - peixe.posX;
            deslocamentoY = mouseY - peixe.posY;
            break;
        }
    }
});

canvas.addEventListener("dblclick", function(event) {
    if (mostrarInstrucoes || modoAlimentacao || modoDecoracao) return;

    const retangulo = canvas.getBoundingClientRect();

    const mouseX = (event.clientX - retangulo.left) *
                   (canvas.width / retangulo.width);

    const mouseY = (event.clientY - retangulo.top) *
                   (canvas.height / retangulo.height);

    // Procura uma decoração na posição do clique
    for (let i = decoracoesColocadas.length - 1; i >= 0; i--) {
        const decoracao = decoracoesColocadas[i];

        const x = decoracao.posX - decoracao.largura / 2;
        const y = decoracao.posY - decoracao.altura / 2;

        if (
            mouseX >= x &&
            mouseX <= x + decoracao.largura &&
            mouseY >= y &&
            mouseY <= y + decoracao.altura
        ) {
            decoracaoEmEdicao = decoracao;
            return;
        }
    }

    decoracaoEmEdicao = null;
});

canvas.addEventListener("mouseup", function() {
    const larguraLixeira = 45;
    const alturaLixeira = imagemLixeira.height * (larguraLixeira / imagemLixeira.width);

    const lixeiraX = 10;
    const lixeiraY = canvas.height - alturaLixeira - 12;

    // Verifica se uma decoração está sendo arrastada
    if (decoracaoArrastada) {
        const centroX = decoracaoArrastada.posX;
        const centroY = decoracaoArrastada.posY;

        if (
            centroX >= lixeiraX &&
            centroX <= lixeiraX + larguraLixeira &&
            centroY >= lixeiraY &&
            centroY <= lixeiraY + alturaLixeira
        ) {
            const indice = decoracoesColocadas.indexOf(decoracaoArrastada);

            if (indice !== -1) {
                decoracoesColocadas.splice(indice, 1);
            }

            decoracaoEmEdicao = null;
        }

        decoracaoArrastada = null;
        arrastandoDecoracao = false;
        return;
    }

    if (!peixeArrastado) return;

    const centroPeixeX = peixeArrastado.posX + peixeArrastado.largura / 2;
    const centroPeixeY = peixeArrastado.posY + peixeArrastado.altura / 2;

    if (
        centroPeixeX >= lixeiraX &&
        centroPeixeX <= lixeiraX + larguraLixeira &&
        centroPeixeY >= lixeiraY &&
        centroPeixeY <= lixeiraY + alturaLixeira
    ) {
        const indice = peixes.indexOf(peixeArrastado);

        if (indice !== -1) {
            peixes.splice(indice, 1);
        }
    }

    peixeArrastado = null;
});
//Objetos de cada peixe, que contém suas coordanas no spritesheet

const peixePalhaco = {nome: "Peixe-palhaço", sx: 0, sy: 24, width: 256, height: 150, contadorMovimento: 0};

const peixeAzul = {nome: "Peixe azul", sx: 768, sy: 19, width: 256, height: 148, contadorMovimento: 0};

const peixeAnjo = {nome: "Peixe anjo", sx: 0, sy: 180, width: 256, height: 192, contadorMovimento: 0};

const peixeVermelho = {nome: "Peixe vermelho", sx: 768, sy: 181, width: 256, height: 176, contadorMovimento: 0};

const peixeDourado = {nome: "Peixe dourado", sx: 0, sy: 375, width: 256, height: 157, contadorMovimento: 0};

const peixeKoi = {nome: "Koi", sx: 768, sy: 361, width: 256, height: 151, contadorMovimento: 0};

const peixeTetra = {nome: "Tetra", sx: 0, sy: 530, width: 259, height: 124, contadorMovimento: 0};

const peixeBaiacu = {nome: "Baiacu", sx: 768, sy: 519, width: 256, height: 151, contadorMovimento: 0};

const peixeListradoRox = {nome: "Peixe listrado roxo", sx: 0, sy: 672, width: 256, height: 146, contadorMovimento: 0};

const peixeListradoAm = {nome: "Peixe listrado amarelo", sx: 768, sy: 673, width: 256, height: 151, contadorMovimento: 0};

const peixeGuppy = {nome: "Guppy", sx: 0, sy: 839, width: 256, height: 147, contadorMovimento: 0};

const peixeBeta = {nome: "Peixe beta", sx: 768, sy: 822, width: 256, height: 172, contadorMovimento: 0};

//////////////////////////////////////////////////////////////////////////////////////////////////////////////////////
// Objetos de cada decoração

const catalogoDecoracoes = [
    {
        nome: "Caverna grande",
        sx: 16, sy: 357, sw: 305, sh: 184
    },
    {
    nome: "Alga verde 1",
    sx: 21, sy: 14, sw: 174, sh: 192
},
{
    nome: "Alga verde 2",
    sx: 225, sy: 31, sw: 158, sh: 175
},
{
    nome: "Planta verde fina",
    sx: 434, sy: 16, sw: 128, sh: 190
},
{
    nome: "Planta de folhas duplas",
    sx: 610, sy: 18, sw: 120, sh: 190
},
{
    nome: "Alga verde larga",
    sx: 762, sy: 24, sw: 131, sh: 184
},
{
    nome: "Coral azul",
    sx: 934, sy: 48, sw: 136, sh: 160
},
{
    nome: "Coral roxo ramificado",
    sx: 1101, sy: 18, sw: 112, sh: 190
},
{
    nome: "Planta roxa pontuda",
    sx: 1243, sy: 26, sw: 112, sh: 179
},
{
    nome: "Coral rosa",
    sx: 1381, sy: 29, sw: 134, sh: 175
},
{
    nome: "Coral laranja 1",
    sx: 21, sy: 223, sw: 163, sh: 127
},
{
    nome: "Coral de tubos rosa",
    sx: 222, sy: 223, sw: 149, sh: 124
},
{
    nome: "Coral roxo",
    sx: 401, sy: 225, sw: 140, sh: 125
},
{
    nome: "Coral de tubos azul",
    sx: 571, sy: 224, sw: 121, sh: 123
},
{
    nome: "Coral laranja 2",
    sx: 720, sy: 223, sw: 117, sh: 127
},
{
    nome: "Coral rosa arredondado",
    sx: 866, sy: 229, sw: 125, sh: 123
},
{
    nome: "Vegetação verde arredondada",
    sx: 1013, sy: 246, sw: 138, sh: 104
},
{ nome: "Pedras empilhadas", sx: 1176, sy: 231, sw: 174, sh: 119 },
{
    nome: "Concha",
    sx: 1376, sy: 232, sw: 132, sh: 123
},
{
    nome: "Conjunto de rochas",
    sx: 332, sy: 379, sw: 181, sh: 162
},
{
    nome: "Rocha vertical",
    sx: 515, sy: 367, sw: 123, sh: 184
},
{
    nome: "Arco de pedras",
    sx: 647, sy: 381, sw: 203, sh: 172
},
{
    nome: "Crânio",
    sx: 859, sy: 395, sw: 121, sh: 138
},
{
    nome: "Coluna",
    sx: 991, sy: 367, sw: 102, sh: 182
},
{
    nome: "Ruína com portal",
    sx: 1111, sy: 367, sw: 199, sh: 182
},
{
    nome: "Parede de pedras",
    sx: 1327, sy: 383, sw: 192, sh: 166
},
{
    nome: "Navio naufragado",
    sx: 19, sy: 550, sw: 439, sh: 207
},
{
    nome: "Baú",
    sx: 479, sy: 602, sw: 161, sh: 136
},
{
    nome: "Tronco oco",
    sx: 663, sy: 590, sw: 170, sh: 150
},
{
    nome: "Vaso decorativo",
    sx: 853, sy: 579, sw: 127, sh: 161
},
{
    nome: "Barril",
    sx: 1013, sy: 592, sw: 128, sh: 147
},
{
    nome: "Roda de navio",
    sx: 1182, sy: 579, sw: 156, sh: 162
},
{
    nome: "Âncora",
    sx: 1349, sy: 571, sw: 164, sh: 171
},
{
    nome: "Farol",
    sx: 18, sy: 762, sw: 155, sh: 233
},
{
    nome: "Coral de tubos roxo",
    sx: 201, sy: 770, sw: 129, sh: 87
},
{
    nome: "Estrela-do-mar",
    sx: 365, sy: 784, sw: 86, sh: 71
},
{
    nome: "Disco de areia",
    sx: 481, sy: 787, sw: 78, sh: 65
},
{
    nome: "Concha espiral",
    sx: 584, sy: 780, sw: 84, sh: 68
},
{
    nome: "Concha grande",
    sx: 677, sy: 784, sw: 111, sh: 71
},
{
    nome: "Coral rosa pequeno",
    sx: 820, sy: 785, sw: 95, sh: 84
},
{
    nome: "Pedras com vegetação",
    sx: 912, sy: 802, sw: 144, sh: 68
},
{
    nome: "Rocha comprida",
    sx: 1252, sy: 776, sw: 264, sh: 95
},
{
    nome: "Planta verde larga",
    sx: 180, sy: 880, sw: 162, sh: 121
},
{
    nome: "Planta verde pequena",
    sx: 365, sy: 881, sw: 101, sh: 120
},
{
    nome: "Coral roxo inferior",
    sx: 496, sy: 882, sw: 135, sh: 113
},
{
    nome: "Planta verde em leque",
    sx: 660, sy: 889, sw: 127, sh: 115
},
{
    nome: "Pedras azuis",
    sx: 806, sy: 903, sw: 119, sh: 95
},
{
    nome: "Coral roxo minúsculo",
    sx: 945, sy: 908, sw: 56, sh: 86
},
{
    nome: "Planta verde vertical",
    sx: 1023, sy: 882, sw: 77, sh: 111
},
{
    nome: "Rochas com vegetação",
    sx: 1113, sy: 881, sw: 199, sh: 114
},
{
    nome: "Conjunto de pedras cinzas",
    sx: 1331, sy: 894, sw: 187, sh: 107
}
];



//////////////////////////////////////////////////////////////////////////////////////////////////////////////////////

const peixe1 = {
    especie: peixePalhaco,
    posX: 100,
    posY: 100,
    velocidade: 0.7,
    velocidadeY: 0,
    velocidadeYAlvo: 0,
    velocidadeXAlvo: 0.7,
    direcao: 1,
    contadorDirecao: 0,
    frameAtual: 0,
    contadorFrame: 0,
    contadorHorizontal: 0,
    largura: 100,
    altura: 60
};

const peixe2 = {
    especie: peixeDourado,
    posX: 300,
    posY: 250,
    velocidade: 1,
    velocidadeY: 0,
    velocidadeYAlvo: 0,
    velocidadeXAlvo: 0.7,
    direcao: 1,
    contadorDirecao: 0,
    frameAtual: 0,
    contadorFrame: 0,
    contadorHorizontal: 0,
    largura: 100,
    altura: 60
};

const imagensSujeira = [];

const nomesSujeira = [
    "algasVerdes",
    "algasCastanhas",
    "excremento",
    "mulm",
    "areiaEsujeira"
];

for (let nome of nomesSujeira) {
    const imagem = carregarImagem(`Imagens/${nome}.png`);
    imagensSujeira.push(imagem);
}

const peixes = [peixe1, peixe2];

const sujeiras = [];
const intervalosSujeira = [5, 10, 15, 20];

canvas.addEventListener("click", function(event) {
    
    const retangulo = canvas.getBoundingClientRect();

    const mouseX = (event.clientX - retangulo.left) *
                   (canvas.width / retangulo.width);

    const mouseY = (event.clientY - retangulo.top) *
                   (canvas.height / retangulo.height);

        // Verifica se a janela de instruções está aberta
    if (mostrarInstrucoes) {

        // Área do botão X
        const botaoX = 690;
        const botaoY = 82;
        const larguraBotao = 32;
        const alturaBotao = 32;

        // Verifica se o usuário clicou no X
        if (
            mouseX >= botaoX &&
            mouseX <= botaoX + larguraBotao &&
            mouseY >= botaoY &&
            mouseY <= botaoY + alturaBotao
        ) {
            mostrarInstrucoes = false;
        }

        return;
    }
    
    if (decoracaoEmEdicao && !modoDecoracao) {
        const decoracao = decoracaoEmEdicao;

        const x = decoracao.posX - decoracao.largura / 2;
        const y = decoracao.posY - decoracao.altura / 2;

        const clicouDentro =
        mouseX >= x &&
        mouseX <= x + decoracao.largura &&
        mouseY >= y &&
        mouseY <= y + decoracao.altura;

        if (!clicouDentro) {
            decoracaoEmEdicao = null;
        }
    }
    
    if (modoDecoracao && decoracaoSelecionada) {
        const novaDecoracao = {
            ...decoracaoSelecionada,
            posX: mouseX,
            posY: mouseY
        };

        decoracoesColocadas.push(novaDecoracao);

        decoracaoEmEdicao = novaDecoracao;

        modoDecoracao = false;
        decoracaoSelecionada = null;

        return;
    }
    
    const larguraLixeira = 45;
    const alturaLixeira = imagemLixeira.height * (larguraLixeira / imagemLixeira.width);

    const lixeiraX = 10;
    const lixeiraY = canvas.height - alturaLixeira - 12;

    if (
        modoAlimentacao &&
        mouseX >= lixeiraX &&
        mouseX <= lixeiraX + larguraLixeira &&
        mouseY >= lixeiraY &&
        mouseY <= lixeiraY + alturaLixeira
    ) {
        modoAlimentacao = false;
        return;
    }

    for (let i = sujeiras.length - 1; i >= 0; i--) {
        let sujeira = sujeiras[i];

        if (
            mouseX >= sujeira.x &&
            mouseX <= sujeira.x + sujeira.largura &&
            mouseY >= sujeira.y &&
            mouseY <= sujeira.y + sujeira.altura
        ) {
            sujeiras.splice(i, 1);
            return;
        }
    }

    if (modoAlimentacao) {
        racoes.push({
            x: mouseX,
            y: mouseY,
            velocidade: 1,
            quadro: proximoGrao
        });
        console.log("Rações adicionadas:", racoes.length);

        proximoGrao++;

        if (proximoGrao >= graosRacao.length) {
            proximoGrao = 0;
        }

        return;
    }

    console.log("Clique em:", mouseX, mouseY);

});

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
const spritePeixes1 = carregarImagem(
    "Imagens/spritePeixes1.png",
    function(imagem) {
        console.log("Largura:", imagem.naturalWidth);
        console.log("Altura:", imagem.naturalHeight);

        peixesCarregados = true;
        iniciarAquario();
    }
);
//////////////////////////////////////////////////////////////////////////////////////////////////////////////////////

// Função para desenhar o peixe-palhaço e que faz ele virar de um lado para o outro quando chega nas bordas do canvas

function desenharPeixe(peixe) {
    ctx.save();

    // Posiciona o ponto de rotação no centro do peixe
    ctx.translate(
        peixe.posX + peixe.largura / 2,
        peixe.posY + peixe.altura / 2
    );

    // Calcula a inclinação de acordo com o movimento
    let angulo = Math.atan2(
        peixe.velocidadeY,
        Math.abs(peixe.velocidade)
    );

    // Corrige a inclinação quando o peixe nada para a esquerda
    if (peixe.direcao === -1) {
        angulo = -angulo;
    }
    

    ctx.rotate(angulo);

    // Vira a imagem horizontalmente quando necessário
    ctx.scale(peixe.direcao, 1);

    ctx.drawImage(
        spritePeixes1,
        peixe.especie.sx + framesPeixe[peixe.frameAtual],
        peixe.especie.sy,
        peixe.especie.width,
        peixe.especie.height,
        -peixe.largura / 2,
        -peixe.altura / 2,
        peixe.largura,
        peixe.altura
    );

    ctx.restore();
}
//////////////////////////////////////////////////////////////////////////////////////////////////////////////////////

//Animação do peixe que faz ele andar
function animar(peixe, racoes) {
    // Atualiza a posição do peixe
    let racaoAlvo = peixe.racaoAlvo;

    if (!racoes.includes(racaoAlvo) || racaoAlvo.peixeAlvo !== peixe) {
        peixe.racaoAlvo = null;
        racaoAlvo = null;

        let menorDistancia = Infinity;

        for (let racao of racoes) {

            if (racao.peixeAlvo && peixes.includes(racao.peixeAlvo)) {
                continue;
            }

            const dx = racao.x - (peixe.posX + peixe.largura / 2);
            const dy = racao.y - (peixe.posY + peixe.altura / 2);

            const distancia = Math.sqrt(dx * dx + dy * dy);

            if (distancia < menorDistancia) {
                menorDistancia = distancia;
                racaoAlvo = racao;
            }
        }

        if (racaoAlvo) {
            racaoAlvo.peixeAlvo = peixe;
            peixe.racaoAlvo = racaoAlvo;
        }
    }

    if (!racaoAlvo) {
    peixe.contadorHorizontal++;

    if (peixe.contadorHorizontal >= 240) {
        let sentido = Math.sign(peixe.velocidade);

        peixe.velocidadeXAlvo = sentido * (0.4 + Math.random() * 0.8);

        peixe.contadorHorizontal = 0;

        
    }  

    peixe.contadorDirecao++;
    if (peixe.contadorDirecao >= 900) {
        peixe.velocidadeXAlvo *= -1;
        peixe.contadorDirecao = 0;
    }    
    peixe.contadorMovimento++;

    if (peixe.contadorMovimento >= 180) {
        if (peixe.velocidadeYAlvo === 0) {
            peixe.velocidadeYAlvo = Math.random() * 2 - 1;
        } else {
            peixe.velocidadeYAlvo = 0;
        }

        peixe.contadorMovimento = 0;
    }
}
    if (racaoAlvo) {
        const dx = racaoAlvo.x - (peixe.posX + peixe.largura / 2);
        const dy = racaoAlvo.y - (peixe.posY + peixe.altura / 2);

        const distancia = Math.sqrt(dx * dx + dy * dy);

        if (distancia < 25) {
            const indice = racoes.indexOf(racaoAlvo);

            if (indice !== -1) {
                racoes.splice(indice, 1);
            }

        racaoAlvo.peixeAlvo = null;
        peixe.racaoAlvo = null;
        racaoAlvo = null;
        peixe.velocidadeXAlvo = peixe.direcao * 0.7;
        peixe.velocidadeYAlvo = 0;
        }else {
            const velocidadePerseguicao = Math.min(1.2, distancia * 0.05);

            peixe.velocidadeXAlvo = (dx / distancia) * velocidadePerseguicao;
            peixe.velocidadeYAlvo = (dy / distancia) * velocidadePerseguicao;
        }
    }   
    const fatorMovimento = racaoAlvo ? 0.08 : 0.02;
    peixe.velocidadeY += (peixe.velocidadeYAlvo - peixe.velocidadeY) * fatorMovimento;

    if (racaoAlvo) {
    const dx = racaoAlvo.x - (peixe.posX + peixe.largura / 2);

    if (Math.abs(dx) > 5) {
        peixe.direcao = dx > 0 ? 1 : -1;
    }
    } else {
        if (peixe.velocidade > 0.05) {
            peixe.direcao = 1;
        } else if (peixe.velocidade < -0.05) {
            peixe.direcao = -1;
        }
    }
    peixe.velocidade += (peixe.velocidadeXAlvo - peixe.velocidade) * fatorMovimento;
    peixe.posX += peixe.velocidade;
    peixe.posY += peixe.velocidadeY;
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
        peixe.velocidadeXAlvo = -Math.abs(peixe.velocidadeXAlvo);
        peixe.direcao = -1;
    }
    // Verifica se chegou à borda esquerda
    if (peixe.posX <= 0) {
        peixe.velocidade = Math.abs(peixe.velocidade);
        peixe.velocidadeXAlvo = Math.abs(peixe.velocidadeXAlvo);
        peixe.direcao = 1;
    }
    // Verifica se chegou ao fundo do aquário
    if (peixe.posY + peixe.altura >= canvas.height) {
        peixe.posY = canvas.height - peixe.altura;
        peixe.velocidadeY = -Math.abs(peixe.velocidadeY);
        peixe.velocidadeYAlvo = -Math.abs(peixe.velocidadeYAlvo);
    }

    // Verifica se chegou ao topo do aquário
    if (peixe.posY <= 0) {
        
        peixe.posY = 0;
        peixe.velocidadeY = Math.abs(peixe.velocidadeY);

        if (peixe.velocidadeYAlvo < 0) {
            peixe.velocidadeYAlvo = Math.abs(peixe.velocidadeYAlvo);
        }
    }
    
}

function sortearIntervaloSujeira() {
    const indice = Math.floor(Math.random() * intervalosSujeira.length);

    return intervalosSujeira[indice] * 60 * 1000;
}

function agendarProximaSujeira() {
    const intervalo = sortearIntervaloSujeira();

    setTimeout(function() {
        if (Math.random() < 0.5 && peixes.length > 0) {
            criarExcremento();
        } else {
            criarSujeira();
        }
        agendarProximaSujeira();
    }, intervalo);
}

function criarSujeira() {
    const tiposSujeira = [0, 1, 3, 4];

    const indice = tiposSujeira[
        Math.floor(Math.random() * tiposSujeira.length)
    ];

    const imagem = imagensSujeira[indice];

    const largura = 35 + Math.random() * 25;
    const altura = imagem.height * (largura / imagem.width);

    const x = 80 + Math.random() * (canvas.width - largura - 100);
    const y = canvas.height - 47 - altura;

    sujeiras.push({
        imagem: imagem,
        x: x,
        y: y,
        largura: largura,
        altura: altura
    });
}

function criarExcremento() {
    if (peixes.length === 0) return;

    const indicePeixe = Math.floor(Math.random() * peixes.length);
    const peixe = peixes[indicePeixe];

    const imagem = imagensSujeira[2];

    const largura = 22;
    const altura = imagem.height * (largura / imagem.width);

    sujeiras.push({
        imagem: imagem,
        x: peixe.posX + peixe.largura / 2,
        y: peixe.posY + peixe.altura / 2,
        largura: largura,
        altura: altura,
        velocidade: 0.5,
        caindo: true
    });
}

//////////////////////////////////////////////////////////////////////////////////////////////////////////////////////
function desenharInstrucoes() {
    if (!mostrarInstrucoes) return;

    ctx.save();
    ctx.imageSmoothingEnabled = false;

    // Escurece o aquário ao fundo
    ctx.fillStyle = "rgba(0, 0, 0, 0.65)";
    ctx.fillRect(0, 0, canvas.width, canvas.height);

    // Desenha o painel principal
    const painelX = 160;
    const painelY = 70;
    const painelLargura = 580;
    const painelAltura = 360;

    ctx.fillStyle = "#EAF6FA";
    ctx.fillRect(painelX, painelY, painelLargura, painelAltura);

    ctx.strokeStyle = "#31566B";
    ctx.lineWidth = 4;
    ctx.strokeRect(painelX, painelY, painelLargura, painelAltura);

    // Título
    ctx.font = "bold 30px Arial";
    ctx.textAlign = "center";
    ctx.textBaseline = "middle";

    ctx.lineWidth = 1.5;
    ctx.strokeStyle = "#31566B";
    ctx.strokeText("BEM-VINDO AO AQUÁRIO!", 450, 110);

    ctx.fillStyle = "#24AFC2";
    ctx.fillText("BEM-VINDO AO AQUÁRIO!", 450, 110);


    // Instruções
    ctx.textAlign = "left";
    ctx.textBaseline = "middle";
    ctx.font = "bold 19px Arial";
    ctx.fillStyle = "#24465B";

    ctx.fillText("PEIXES", 185, 155);
    ctx.fillText("ALIMENTAÇÃO", 185, 210);
    ctx.fillText("DECORAÇÕES", 185, 265);
    ctx.fillText("EDIÇÃO", 185, 320);
    ctx.fillText("LIMPEZA", 185, 375);

    // Descrições
    ctx.font = "16px Arial";
    ctx.fillStyle = "#426477";

    ctx.fillText("Abra o menu e escolha os peixes para adicionar ao aquário.", 185, 177);
    ctx.fillText("Selecione o alimento e clique no aquário para alimentar os peixes.", 185, 232);
    ctx.fillText("Escolha uma decoração e clique no aquário para posicioná-la.", 185, 287);
    ctx.fillText("Dê dois cliques em uma decoração para selecioná-la e editá-la.", 185, 342);
    ctx.fillText("Arraste os peixes ou as decorações até a lixeira para removê-los.", 185, 397);

    // Botão de fechar
    ctx.fillStyle = "#31566B";
    ctx.fillRect(690, 82, 32, 32);

    ctx.font = "bold 22px Arial";
    ctx.textAlign = "center";
    ctx.textBaseline = "middle";
    ctx.fillStyle = "#FFFFFF";
    ctx.fillText("X", 706, 98);

    ctx.restore();
}

//Função que atualiza o aquário, desenhando o fundo e chamando a função de animação do peixe
function atualizarAquario() {
    ctx.imageSmoothingEnabled = false;
    ctx.imageSmoothingQuality = "low";
    ctx.clearRect(0, 0, canvas.width, canvas.height);

    ctx.drawImage(fundo, 0, 0, canvas.width, canvas.height);

    ctx.imageSmoothingEnabled = false;
    for (let decoracao of decoracoesColocadas) {
        ctx.drawImage(
            imagemDecoracoes,
            decoracao.sx,
            decoracao.sy,
            decoracao.sw,
            decoracao.sh,
            decoracao.posX - decoracao.largura / 2,
            decoracao.posY - decoracao.altura / 2,
            decoracao.largura,
            decoracao.altura
        );
    }

    for (let sujeira of sujeiras) {
        if (sujeira.caindo) {
            const limiteFundo = canvas.height - 47 - sujeira.altura;

            sujeira.y += sujeira.velocidade;

            if (sujeira.y >= limiteFundo) {
                sujeira.y = limiteFundo;
                sujeira.caindo = false;
            }
        }
        if (sujeira.imagem.complete && sujeira.imagem.naturalWidth > 0) {
            ctx.drawImage(
                sujeira.imagem,
                sujeira.x,
                sujeira.y,
                sujeira.largura,
                sujeira.altura
            );
        }
    }

    if (imagemLixeira.complete && imagemLixeira.naturalWidth > 0) {
        const largura = 45;
        const altura = imagemLixeira.height * (largura / imagemLixeira.width);

        ctx.drawImage(
            imagemLixeira,
            10,
            canvas.height - altura - 12,
            largura,
            altura
        );
    }



    // Atualiza e desenha cada peixe
    for (let peixe of peixes) {
        animar(peixe, racoes);
        desenharPeixe(peixe);
    }


    if (
    (modoDecoracao && decoracaoSelecionada || decoracaoEmEdicao) &&
        imagemDecoracoes.complete &&
        imagemDecoracoes.naturalWidth > 0
    ) {
        const decoracao = decoracaoEmEdicao || decoracaoSelecionada;
        const centroX = modoDecoracao ? mouseX : decoracao.posX;
        const centroY = modoDecoracao ? mouseY : decoracao.posY;

        ctx.save();
        ctx.globalAlpha = 0.6;

        ctx.drawImage(
            imagemDecoracoes,
            decoracao.sx,
            decoracao.sy,
            decoracao.sw,
            decoracao.sh,
            centroX - decoracao.largura / 2,
            centroY - decoracao.altura / 2,
            decoracao.largura,
            decoracao.altura
        );

        ctx.restore();

        const x = centroX - decoracao.largura / 2;
        const y = centroY - decoracao.altura / 2;

        // Desenha a caixa de seleção
        ctx.save();

        ctx.strokeStyle = "#D8F3FF";
        ctx.lineWidth = 1.5;
        ctx.setLineDash([5, 4]);

        ctx.strokeRect(
            x,
            y,
            decoracao.largura,
            decoracao.altura
        );

        // Desenha o controle no canto inferior direito
        ctx.setLineDash([]);

        const tamanhoAlca = 14;
        const alcaX = x + decoracao.largura - tamanhoAlca / 2;
        const alcaY = y + decoracao.altura - tamanhoAlca / 2;

        ctx.fillStyle = "#FFFFFF";
        ctx.strokeStyle = "#31566B";

        ctx.fillRect(alcaX, alcaY, tamanhoAlca, tamanhoAlca);
        ctx.strokeRect(alcaX, alcaY, tamanhoAlca, tamanhoAlca);

        // Desenha a setinha diagonal
        ctx.beginPath();

        ctx.moveTo(alcaX + 3, alcaY + 10);
        ctx.lineTo(alcaX + 10, alcaY + 3);

        ctx.moveTo(alcaX + 3, alcaY + 10);
        ctx.lineTo(alcaX + 3, alcaY + 6);

        ctx.moveTo(alcaX + 3, alcaY + 10);
        ctx.lineTo(alcaX + 7, alcaY + 10);

        ctx.moveTo(alcaX + 10, alcaY + 3);
        ctx.lineTo(alcaX + 6, alcaY + 3);

        ctx.moveTo(alcaX + 10, alcaY + 3);
        ctx.lineTo(alcaX + 10, alcaY + 7);

        ctx.stroke();

        ctx.restore();
    }

    if (modoAlimentacao && imagemRacao.complete && imagemRacao.naturalWidth > 0) {
        const largura = 40;
        const altura = imagemRacao.height * (largura / imagemRacao.width);

        ctx.save();

        ctx.translate(mouseX, mouseY);
        ctx.rotate(-37 * Math.PI / 180);

        ctx.drawImage(
            imagemRacao,
            -largura / 2,
            -altura / 2,
            largura,
            altura
        );

    ctx.restore();
    }

    for (let racao of racoes) {
        if (racao.y < canvas.height - 50) {
            racao.y += racao.velocidade;

            if (racao.y > canvas.height - 50) {
                racao.y = canvas.height - 50;
            }
        }

        const imagem = graosRacao[racao.quadro];

        if (imagem.complete && imagem.naturalWidth > 0) {
            ctx.drawImage(
                imagem,
                racao.x,
                racao.y,
                12,
                12
            );
        }
    }
    desenharInstrucoes();

    requestAnimationFrame(atualizarAquario);
}


//////////////////////////////////////////////////////////////////////////////////////////////////////////////////////

function iniciarAquario() {
    if (fundoCarregado && peixesCarregados) {
        criarGaleria();
        agendarProximaSujeira();
        atualizarAquario();
    }
}


const framesPeixe = [0, 256, 512]

//Galeria que mostra os peixes disponíveis para o usuário escolher

function gerarPosicaoLivre() {
    const largura = 100;
    const altura = 60;
    const margem = 60;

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

        if (modoDecoracao && decoracaoSelecionada) {
            const decoracao = decoracaoSelecionada;

            ctx.globalAlpha = 0.6;

            ctx.drawImage(
                imagemDecoracoes,
                decoracao.sx,
                decoracao.sy,
                decoracao.sw,
                decoracao.sh,
                mouseX - decoracao.largura / 2,
                mouseY - decoracao.altura / 2,
                decoracao.largura,
                decoracao.altura
            );

            ctx.globalAlpha = 1;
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
            velocidadeY: 0,
            velocidadeYAlvo: 0,
            velocidadeXAlvo: 0.7,
            contadorMovimento: 0,
            direcao: 1,
            contadorDirecao: 0,
            frameAtual: 0,
            contadorFrame: 0,
            contadorHorizontal: 0,
            largura: 100,
            altura: 60
        };
        peixes.push(novoPeixe);
        galeriaPeixes.style.display = "none";
        });
    }
}

function criarGaleriaDecoracoes() {
    for (let decoracao of catalogoDecoracoes) {
        const miniatura = document.createElement("canvas");

        miniatura.width = 100;
        miniatura.height = 80;

        const miniCtx = miniatura.getContext("2d");

        const escala = Math.min(
            miniatura.width / decoracao.sw,
            miniatura.height / decoracao.sh
        );

        const largura = decoracao.sw * escala;
        const altura = decoracao.sh * escala;

        const x = (miniatura.width - largura) / 2;
        const y = (miniatura.height - altura) / 2;
  

        miniCtx.drawImage(
            imagemDecoracoes,
            decoracao.sx,
            decoracao.sy,
            decoracao.sw,
            decoracao.sh,
            x,
            y,
            largura,
            altura
        );


        listaDecoracoes.appendChild(miniatura);

        miniatura.addEventListener("click", function() {
            decoracaoSelecionada = {
                ...decoracao,
                posX: canvas.width / 2,
                posY: canvas.height / 2,
                largura: 100,
                altura: 100 * (decoracao.sh / decoracao.sw)
            };

            modoDecoracao = true;
            galeriaDecoracoes.style.display = "none";
        });
    }

    galeriaDecoracoesCriada = true;
}

//////////////////////////////////////////////////////////////////////////////////////////////////////////////////////
