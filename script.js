// 1. INICIALIZAÇÃO DO CANVAS E ELEMENTOS HTML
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


// 2. VARIÁVEIS GLOBAIS E ESTADOS DO JOGO

// Estados de carregamento
let fundoCarregado = false;
let peixesCarregados = false;
let galeriaDecoracoesCriada = false;

// Controle dos peixes e do mouse
let peixeArrastado = null;
let deslocamentoX = 0;
let deslocamentoY = 0;
let mouseX = 0;
let mouseY = 0;

// Controle da alimentação
let modoAlimentacao = false;
let proximoGrao = 0;

// Controle das decorações
let decoracoesColocadas = [];
let decoracaoSelecionada = null;
let modoDecoracao = false;
let redimensionandoDecoracao = false;
let decoracaoEmEdicao = null;
let arrastandoDecoracao = false;
let decoracaoArrastada = null;

// Controle da janela inicial
let mostrarInstrucoes = true;

// Quadros de animação dos peixes
const framesPeixe = [0, 256, 512];


// 3. FUNÇÃO AUXILIAR PARA CARREGAMENTO DE IMAGENS

const graosRacao = [];
const imagensSujeira = [];

// Carrega uma imagem e executa uma função quando ela termina de carregar.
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

// 4. CARREGAMENTO DAS IMAGENS

// Carrega o fundo do aquário e inicia o jogo quando estiver disponível.
const fundo = carregarImagem(
    "Imagens/fundoDoAquario.jpg",
    function() {
        fundoCarregado = true;
        iniciarAquario();
    }
);

const imagemLixeira = carregarImagem("Imagens/lixeira.png");

// Carrega as imagens das decorações e cria a galeria quando necessário.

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

const imagemRacao = carregarImagem("Imagens/racao.png");
// Armazena as imagens dos três tipos de grãos de ração.
for (let i = 1; i <= 3; i++) {
    const grao = carregarImagem(`Imagens/grao${i}.png`);
    graosRacao.push(grao);
}


const nomesSujeira = [
    "algasVerdes",
    "algasCastanhas",
    "excremento",
    "mulm",
    "areiaEsujeira"
];
// Carrega e armazena todas as imagens de sujeira.
for (let nome of nomesSujeira) {
    const imagem = carregarImagem(`Imagens/${nome}.png`);
    imagensSujeira.push(imagem);
}

const spritePeixes1 = carregarImagem(
    "Imagens/spritePeixes1.png",
    function(imagem) {
        console.log("Largura:", imagem.naturalWidth);
        console.log("Altura:", imagem.naturalHeight);

        peixesCarregados = true;
        iniciarAquario();
    }
);


// 5. DADOS DAS ESPÉCIES DE PEIXES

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


// 6. CATÁLOGO DE DECORAÇÕES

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

// 7. OBJETOS INICIAIS E ARRAYS DO JOGO

const peixes = [];
const racoes = [];
const sujeiras = [];
const intervalosSujeira = [5, 10, 15, 20];



// 8. SISTEMA DOS PEIXES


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
// Controla a movimentação, o comportamento e a alimentação de cada peixe.
function animar(peixe, racoes) {

    // Verifica se o peixe ainda possui uma ração como alvo.
    let racaoAlvo = peixe.racaoAlvo;

    // Procura uma nova ração caso o alvo anterior não esteja mais disponível.
    if (!racoes.includes(racaoAlvo) || racaoAlvo.peixeAlvo !== peixe) {
        peixe.racaoAlvo = null;
        racaoAlvo = null;

        let menorDistancia = Infinity;

        // Procura a ração mais próxima que ainda não foi escolhida por outro peixe.
        for (let racao of racoes) {

            if (racao.peixeAlvo && peixes.includes(racao.peixeAlvo)) {
                continue;
            }

            // Calcula a distância entre o peixe e a ração.
            const dx = racao.x - (peixe.posX + peixe.largura / 2);
            const dy = racao.y - (peixe.posY + peixe.altura / 2);

            const distancia = Math.sqrt(dx * dx + dy * dy);

            // Guarda a ração que estiver mais próxima.
            if (distancia < menorDistancia) {
                menorDistancia = distancia;
                racaoAlvo = racao;
            }
        }

        // Define a ração escolhida como alvo do peixe.
        if (racaoAlvo) {
            racaoAlvo.peixeAlvo = peixe;
            peixe.racaoAlvo = racaoAlvo;
        }
    }

    // Movimentação natural do peixe quando não está perseguindo alimento.
    if (!racaoAlvo) {
        // Altera a velocidade horizontal do peixe periodicamente.
        peixe.contadorHorizontal++;

        if (peixe.contadorHorizontal >= 240) {
            let sentido = Math.sign(peixe.velocidade);

            peixe.velocidadeXAlvo = sentido * (0.4 + Math.random() * 0.8);

            peixe.contadorHorizontal = 0;
        }

        // Faz o peixe mudar de direção após determinado intervalo.
        peixe.contadorDirecao++;

        if (peixe.contadorDirecao >= 900) {
            peixe.velocidadeXAlvo *= -1;
            peixe.contadorDirecao = 0;
        }

        // Alterna entre movimentos horizontais e verticais.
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

    // Calcula o movimento necessário para alcançar a ração.
    if (racaoAlvo) {
        const dx = racaoAlvo.x - (peixe.posX + peixe.largura / 2);
        const dy = racaoAlvo.y - (peixe.posY + peixe.altura / 2);

        const distancia = Math.sqrt(dx * dx + dy * dy);

        // Verifica se o peixe chegou perto o suficiente para comer.
        if (distancia < 25) {
            const indice = racoes.indexOf(racaoAlvo);

            // Remove a ração do aquário após ser consumida.
            if (indice !== -1) {
                racoes.splice(indice, 1);
            }

            // Libera o alvo e retoma a movimentação normal.
            racaoAlvo.peixeAlvo = null;
            peixe.racaoAlvo = null;
            racaoAlvo = null;
            peixe.velocidadeXAlvo = peixe.direcao * 0.7;
            peixe.velocidadeYAlvo = 0;

        } else {
            // Ajusta a velocidade para o peixe se aproximar da ração.
            const velocidadePerseguicao = Math.min(1.2, distancia * 0.05);

            peixe.velocidadeXAlvo = (dx / distancia) * velocidadePerseguicao;
            peixe.velocidadeYAlvo = (dy / distancia) * velocidadePerseguicao;
        }
    }

    // Suaviza as mudanças de velocidade durante a movimentação.
    const fatorMovimento = racaoAlvo ? 0.08 : 0.02;
    peixe.velocidadeY += (peixe.velocidadeYAlvo - peixe.velocidadeY) * fatorMovimento;

    // Ajusta a direção do peixe de acordo com a posição da ração.
    if (racaoAlvo) {
        const dx = racaoAlvo.x - (peixe.posX + peixe.largura / 2);

        if (Math.abs(dx) > 5) {
            peixe.direcao = dx > 0 ? 1 : -1;
        }
    } else {
        // Mantém a imagem do peixe orientada conforme seu deslocamento horizontal.
        if (peixe.velocidade > 0.05) {
            peixe.direcao = 1;
        } else if (peixe.velocidade < -0.05) {
            peixe.direcao = -1;
        }
    }

    // Atualiza as velocidades e a posição do peixe.
    peixe.velocidade += (peixe.velocidadeXAlvo - peixe.velocidade) * fatorMovimento;
    peixe.posX += peixe.velocidade;
    peixe.posY += peixe.velocidadeY;

    // Controla a velocidade da animação dos quadros do peixe.
    peixe.contadorFrame += 1;

    if (peixe.contadorFrame >= 35) {
        peixe.frameAtual = (peixe.frameAtual + 1) % framesPeixe.length;
        peixe.contadorFrame = 0;
    }

    // Inverte o movimento quando o peixe alcança a borda direita.
    if (peixe.posX + peixe.largura >= canvas.width) {
        peixe.velocidade = -Math.abs(peixe.velocidade);
        peixe.velocidadeXAlvo = -Math.abs(peixe.velocidadeXAlvo);
        peixe.direcao = -1;
    }

    // Inverte o movimento quando o peixe alcança a borda esquerda.
    if (peixe.posX <= 0) {
        peixe.velocidade = Math.abs(peixe.velocidade);
        peixe.velocidadeXAlvo = Math.abs(peixe.velocidadeXAlvo);
        peixe.direcao = 1;
    }

    // Impede que o peixe ultrapasse o fundo do aquário.
    if (peixe.posY + peixe.altura >= canvas.height) {
        peixe.posY = canvas.height - peixe.altura;
        peixe.velocidadeY = -Math.abs(peixe.velocidadeY);
        peixe.velocidadeYAlvo = -Math.abs(peixe.velocidadeYAlvo);
    }

    // Impede que o peixe ultrapasse o topo do aquário.
    if (peixe.posY <= 0) {
        peixe.posY = 0;
        peixe.velocidadeY = Math.abs(peixe.velocidadeY);

        if (peixe.velocidadeYAlvo < 0) {
            peixe.velocidadeYAlvo = Math.abs(peixe.velocidadeYAlvo);
        }
    }
}


// Encontra uma posição longe de outros peixes no aquário para adicionar um novo peixe.
function gerarPosicaoLivre() {
    // Define as dimensões do peixe e o espaço mínimo entre eles.
    const largura = 100;
    const altura = 60;
    const margem = 60;

    // Tenta encontrar uma posição adequada até 100 vezes.
    for (let tentativa = 0; tentativa < 100; tentativa++) {
        const x = Math.random() * (canvas.width - largura);
        const y = Math.random() * (canvas.height - altura);

        let sobreposto = false;

        // Verifica se a posição escolhida está muito próxima de outro peixe.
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

        // Retorna a posição encontrada caso não exista sobreposição.
        if (!sobreposto) {
            return { x: x, y: y };
        }
    }

    // Retorna null caso nenhuma posição adequada seja encontrada.
    return null;
}

// Cria a galeria de peixes disponíveis para adicionar ao aquário.
function criarGaleria() {
    

    // Percorre todas as espécies cadastradas.
    for (let especie of especies) {

        // Cria uma miniatura para representar cada espécie na galeria.
        const miniatura = document.createElement("canvas");
        miniatura.width = 100;
        miniatura.height = 70;
        const miniCtx = miniatura.getContext("2d");

        // Calcula a escala para ajustar o peixe ao tamanho da miniatura.
        const escala = Math.min(
            miniatura.width / especie.width,
            miniatura.height / especie.height
        );

        const largura = especie.width * escala;
        const altura = especie.height * escala;

        // Centraliza a imagem do peixe na miniatura.
        const x = (miniatura.width - largura) / 2;
        const y = (miniatura.height - altura) / 2;

        // Desenha o peixe utilizando suas coordenadas no spritesheet.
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

        // Adiciona a miniatura à galeria.
        listaPeixes.appendChild(miniatura);

        // Adiciona um evento para criar um peixe quando sua miniatura for clicada.
        miniatura.addEventListener("click", function() {
            const posicao = gerarPosicaoLivre();

            // Impede a criação caso não seja encontrada uma posição livre.
            if (!posicao) return;

            // Cria um novo peixe com suas características e posição inicial.
            const novoPeixe = {
                especie: especie,
                posX: posicao.x,
                posY: posicao.y,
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

            // Adiciona o novo peixe ao aquário e fecha a galeria.
            peixes.push(novoPeixe);
            galeriaPeixes.style.display = "none";
        });
    }
}

// 9. SISTEMA DE SUJEIRA E LIMPEZA

// Sorteia o intervalo de tempo até o próximo evento de sujeira.
function sortearIntervaloSujeira() {

    // Escolhe aleatoriamente uma posição do array de intervalos.
    const indice = Math.floor(Math.random() * intervalosSujeira.length);

    // Converte o intervalo escolhido de minutos para milissegundos.
    return intervalosSujeira[indice] * 60 * 1000;
}

// Agenda o próximo evento de sujeira no aquário.
function agendarProximaSujeira() {

    // Define quanto tempo será esperado até o próximo evento.
    const intervalo = sortearIntervaloSujeira();

    setTimeout(function() {

        // Decide aleatoriamente se será criado um excremento ou outro tipo de sujeira.
        // Excrementos só podem ser criados quando existem peixes no aquário.
        if (Math.random() < 0.5 && peixes.length > 0) {
            criarExcremento();
        } else {
            criarSujeira();
        }

        // Agenda automaticamente o próximo evento.
        agendarProximaSujeira();

    }, intervalo);
}

// Cria um tipo aleatório de sujeira no fundo do aquário.
function criarSujeira() {

    // Índices das imagens que podem ser utilizadas como sujeira.
    const tiposSujeira = [0, 1, 3, 4];

    // Sorteia um dos tipos de sujeira disponíveis.
    const indice = tiposSujeira[
        Math.floor(Math.random() * tiposSujeira.length)
    ];

    const imagem = imagensSujeira[indice];

    // Define uma largura aleatória e calcula a altura proporcional da imagem.
    const largura = 35 + Math.random() * 25;
    const altura = imagem.height * (largura / imagem.width);

    // Define uma posição aleatória próxima ao fundo do aquário.
    const x = 80 + Math.random() * (canvas.width - largura - 100);
    const y = canvas.height - 47 - altura;

    // Adiciona a sujeira criada à lista de elementos do aquário.
    sujeiras.push({
        imagem: imagem,
        x: x,
        y: y,
        largura: largura,
        altura: altura
    });
}

// Cria um excremento a partir de um peixe aleatório do aquário.
function criarExcremento() {

    // Impede a criação de excrementos caso não existam peixes.
    if (peixes.length === 0) return;

    // Escolhe aleatoriamente um dos peixes do aquário.
    const indicePeixe = Math.floor(Math.random() * peixes.length);
    const peixe = peixes[indicePeixe];

    // Seleciona a imagem correspondente ao excremento.
    const imagem = imagensSujeira[2];

    // Define a largura e calcula a altura proporcional da imagem.
    const largura = 22;
    const altura = imagem.height * (largura / imagem.width);

    // Adiciona o excremento à lista de sujeiras, próximo ao peixe escolhido.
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

// 10. SISTEMA DE DECORAÇÕES

// Cria a galeria com as decorações disponíveis para o aquário.
function criarGaleriaDecoracoes() {

    // Percorre todas as decorações cadastradas no catálogo.
    for (let decoracao of catalogoDecoracoes) {

        // Cria uma miniatura para representar cada decoração na galeria.
        const miniatura = document.createElement("canvas");

        miniatura.width = 100;
        miniatura.height = 80;

        const miniCtx = miniatura.getContext("2d");

        // Calcula a escala para ajustar a decoração ao tamanho da miniatura.
        const escala = Math.min(
            miniatura.width / decoracao.sw,
            miniatura.height / decoracao.sh
        );

        const largura = decoracao.sw * escala;
        const altura = decoracao.sh * escala;

        // Centraliza a imagem da decoração na miniatura.
        const x = (miniatura.width - largura) / 2;
        const y = (miniatura.height - altura) / 2;

        // Desenha a decoração utilizando suas coordenadas na imagem original.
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

        // Adiciona a miniatura à galeria.
        listaDecoracoes.appendChild(miniatura);

        // Adiciona um evento para selecionar a decoração ao clicar nela.
        miniatura.addEventListener("click", function() {

            // Armazena a decoração selecionada e define sua posição e tamanho inicial.
            decoracaoSelecionada = {
                ...decoracao,
                posX: canvas.width / 2,
                posY: canvas.height / 2,
                largura: 100,
                altura: 100 * (decoracao.sh / decoracao.sw)
            };

            // Ativa o modo de posicionamento e fecha a galeria.
            modoDecoracao = true;
            galeriaDecoracoes.style.display = "none";
        });
    }

    // Indica que a galeria já foi criada.
    galeriaDecoracoesCriada = true;
}

// 11. INTERFACE E INSTRUÇÕES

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


// 12. ATUALIZAÇÃO E DESENHA DO AQUÁRIO


// Atualiza e desenha todos os elementos do aquário continuamente.
function atualizarAquario() {

    // Configura a qualidade de renderização e limpa o quadro anterior.
    ctx.imageSmoothingEnabled = false;
    ctx.clearRect(0, 0, canvas.width, canvas.height);

    // Desenha o fundo do aquário ocupando todo o canvas.
    ctx.drawImage(fundo, 0, 0, canvas.width, canvas.height);

    // Mantém a imagem sem suavização e desenha as decorações já colocadas.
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

    // Atualiza a posição e desenha cada sujeira do aquário.
    for (let sujeira of sujeiras) {

        // Verifica se a sujeira ainda está caindo.
        if (sujeira.caindo) {

            // Define a altura máxima até onde a sujeira pode cair.
            const limiteFundo = canvas.height - 47 - sujeira.altura;

            // Atualiza a posição vertical de acordo com sua velocidade.
            sujeira.y += sujeira.velocidade;

            // Impede que a sujeira ultrapasse o fundo do aquário.
            if (sujeira.y >= limiteFundo) {
                sujeira.y = limiteFundo;
                sujeira.caindo = false;
            }
        }

        // Desenha a sujeira somente se sua imagem estiver carregada corretamente.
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

    // Verifica se a imagem da lixeira está carregada antes de desenhá-la.
    if (imagemLixeira.complete && imagemLixeira.naturalWidth > 0) {

        // Define a largura da lixeira e calcula sua altura proporcional.
        const largura = 45;
        const altura = imagemLixeira.height * (largura / imagemLixeira.width);

        // Desenha a lixeira no canto inferior esquerdo do aquário.
        ctx.drawImage(
            imagemLixeira,
            10,
            canvas.height - altura - 12,
            largura,
            altura
        );
    }

    // Atualiza o movimento e desenha cada peixe do aquário.
    for (let peixe of peixes) {
        animar(peixe, racoes);
        desenharPeixe(peixe);
    }

    // Verifica se existe uma decoração selecionada ou em edição.
    // Também verifica se a imagem das decorações já foi carregada.
    if (
        (modoDecoracao && decoracaoSelecionada || decoracaoEmEdicao) &&
        imagemDecoracoes.complete &&
        imagemDecoracoes.naturalWidth > 0
    ) {

        // Define qual decoração será exibida.
        const decoracao = decoracaoEmEdicao || decoracaoSelecionada;

        // Define a posição da decoração: acompanha o mouse ou utiliza sua posição atual.
        const centroX = modoDecoracao ? mouseX : decoracao.posX;
        const centroY = modoDecoracao ? mouseY : decoracao.posY;

        // Salva as configurações atuais do desenho e aplica transparência à decoração.
        ctx.save();
        ctx.globalAlpha = 0.6;

        // Desenha uma prévia da decoração na posição definida.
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

        // Restaura as configurações anteriores do desenho.
        ctx.restore();

        // Calcula o canto superior esquerdo da decoração.
        const x = centroX - decoracao.largura / 2;
        const y = centroY - decoracao.altura / 2;

        // Desenha a caixa de seleção ao redor da decoração.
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

        // Desenha o controle de redimensionamento no canto inferior direito.
        ctx.setLineDash([]);

        const tamanhoAlca = 14;
        const alcaX = x + decoracao.largura - tamanhoAlca / 2;
        const alcaY = y + decoracao.altura - tamanhoAlca / 2;

        ctx.fillStyle = "#FFFFFF";
        ctx.strokeStyle = "#31566B";

        ctx.fillRect(alcaX, alcaY, tamanhoAlca, tamanhoAlca);
        ctx.strokeRect(alcaX, alcaY, tamanhoAlca, tamanhoAlca);

        // Desenha a setinha diagonal para indicar a possibilidade de redimensionamento.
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

        // Restaura as configurações anteriores do desenho.
        ctx.restore();
    }

    // Verifica se o modo de alimentação está ativo e se a imagem da ração foi carregada.
    if (modoAlimentacao && imagemRacao.complete && imagemRacao.naturalWidth > 0) {

        // Define o tamanho da imagem da ração, mantendo sua proporção.
        const largura = 40;
        const altura = imagemRacao.height * (largura / imagemRacao.width);

        ctx.save();

        // Posiciona a imagem no cursor e aplica uma rotação de -37 graus.
        ctx.translate(mouseX, mouseY);
        ctx.rotate(-37 * Math.PI / 180);

        // Desenha a imagem da ração centralizada no cursor.
        ctx.drawImage(
            imagemRacao,
            -largura / 2,
            -altura / 2,
            largura,
            altura
        );

        ctx.restore();
    }

    // Atualiza a posição e desenha cada grão de ração.
    for (let racao of racoes) {

        // Faz o grão cair até alcançar o limite inferior do aquário.
        if (racao.y < canvas.height - 50) {
            racao.y += racao.velocidade;

            // Impede que o grão ultrapasse o limite definido.
            if (racao.y > canvas.height - 50) {
                racao.y = canvas.height - 50;
            }
        }

        // Seleciona a imagem correspondente ao quadro de animação do grão.
        const imagem = graosRacao[racao.quadro];

        // Desenha o grão somente se sua imagem estiver carregada corretamente.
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

    // Desenha as instruções iniciais, caso estejam visíveis.
    desenharInstrucoes();

    // Solicita a execução de um novo quadro da animação.
    requestAnimationFrame(atualizarAquario);
}

// 14. EVENTOS E CONTROLES DO USUÁRIO

// Controla a abertura e o fechamento do menu principal.
botaoMenu.addEventListener("click", function() {

    // Verifica se o menu já está aberto.
    if (menuAquario.style.display === "flex") {
        menuAquario.style.display = "none";
    } else {
        // Se estiver fechado, abre o menu.
        menuAquario.style.display = "flex";
    }
});

// Abre a galeria de peixes ao selecionar essa opção no menu.
opcaoPeixes.addEventListener("click", function() {

    // Fecha o menu principal e exibe a galeria de peixes.
    menuAquario.style.display = "none";
    galeriaPeixes.style.display = "block";
});
fecharGaleria.addEventListener("click", function() {
    galeriaPeixes.style.display = "none";
});
// Abre a galeria de decorações ao selecionar essa opção no menu.
opcaoDecoracoes.addEventListener("click", function() {

    // Fecha o menu principal e exibe a galeria de decorações.
    menuAquario.style.display = "none";
    galeriaDecoracoes.style.display = "block";

    // Verifica se a galeria ainda não foi criada e se a imagem está carregada.
    if (
        !galeriaDecoracoesCriada &&
        imagemDecoracoes.complete &&
        imagemDecoracoes.naturalWidth > 0
    ) {

        // Cria as miniaturas das decorações disponíveis.
        criarGaleriaDecoracoes();
    }
});
fecharGaleriaDecoracoes.addEventListener("click", function() {
    galeriaDecoracoes.style.display = "none";
});
// Ativa ou desativa o modo de alimentação ao clicar no botão correspondente.
botaoAlimento.addEventListener("click", function() {

    // Inverte o estado atual do modo de alimentação.
    modoAlimentacao = !modoAlimentacao;

    // Fecha o menu principal.
    menuAquario.style.display = "none";
});

// Detecta o movimento do mouse dentro do canvas.
canvas.addEventListener("mousemove", function(event) {

    // Obtém as dimensões e a posição do canvas na tela.
    const rect = canvas.getBoundingClientRect();

    // Converte as coordenadas do mouse para as dimensões internas do canvas.
    mouseX = (event.clientX - rect.left) * (canvas.width / rect.width);
    mouseY = (event.clientY - rect.top) * (canvas.height / rect.height);

    // Verifica se uma decoração está sendo redimensionada.
    if (redimensionandoDecoracao && decoracaoEmEdicao) {
        const decoracao = decoracaoEmEdicao;

        // Guarda a posição inicial do canto superior esquerdo da decoração.
        const xInicial = decoracao.posX - decoracao.largura / 2;
        const yInicial = decoracao.posY - decoracao.altura / 2;

        // Calcula a nova largura com base na posição do mouse.
        // Math.max impede que a decoração fique menor que 20 pixels.
        const novaLargura = Math.max(20, mouseX - xInicial);

        // Atualiza as dimensões, mantendo a proporção original da decoração.
        decoracao.largura = novaLargura;
        decoracao.altura = novaLargura * (decoracao.sh / decoracao.sw);

        // Recalcula o centro da decoração para manter sua posição inicial.
        decoracao.posX = xInicial + decoracao.largura / 2;
        decoracao.posY = yInicial + decoracao.altura / 2;
    }

    // Verifica se uma decoração está sendo arrastada pelo aquário.
    if (arrastandoDecoracao && decoracaoEmEdicao) {

        // Atualiza a posição da decoração acompanhando o movimento do mouse.
        decoracaoEmEdicao.posX = mouseX - deslocamentoX;
        decoracaoEmEdicao.posY = mouseY - deslocamentoY;
    }

    // Verifica se existe um peixe sendo arrastado.
    if (peixeArrastado) {

        // Atualiza a posição do peixe acompanhando o movimento do mouse.
        peixeArrastado.posX = mouseX - deslocamentoX;
        peixeArrastado.posY = mouseY - deslocamentoY;
    }
});

// Detecta os cliques realizados dentro do canvas.
canvas.addEventListener("click", function(event) {

    // Obtém a posição e as dimensões do canvas na tela.
    const retangulo = canvas.getBoundingClientRect();

    // Converte as coordenadas do clique para as dimensões internas do canvas.
    const mouseX = (event.clientX - retangulo.left) *
                   (canvas.width / retangulo.width);

    const mouseY = (event.clientY - retangulo.top) *
                   (canvas.height / retangulo.height);

    // Verifica se a janela de instruções está aberta.
    if (mostrarInstrucoes) {

        // Define a posição e as dimensões da área do botão X.
        const botaoX = 690;
        const botaoY = 82;
        const larguraBotao = 32;
        const alturaBotao = 32;

        // Verifica se o usuário clicou dentro da área do botão X.
        if (
            mouseX >= botaoX &&
            mouseX <= botaoX + larguraBotao &&
            mouseY >= botaoY &&
            mouseY <= botaoY + alturaBotao
        ) {
            // Fecha a janela de instruções.
            mostrarInstrucoes = false;
        }

        // Impede que o mesmo clique execute outras ações.
        return;
    }

    // Verifica se existe uma decoração em edição e se o modo de posicionamento está desativado.
    if (decoracaoEmEdicao && !modoDecoracao) {
        const decoracao = decoracaoEmEdicao;

        // Calcula a posição do canto superior esquerdo da decoração.
        const x = decoracao.posX - decoracao.largura / 2;
        const y = decoracao.posY - decoracao.altura / 2;

        // Verifica se o clique aconteceu dentro dos limites da decoração.
        const clicouDentro =
        mouseX >= x &&
        mouseX <= x + decoracao.largura &&
        mouseY >= y &&
        mouseY <= y + decoracao.altura;

        // Desmarca a decoração caso o usuário clique fora dela.
        if (!clicouDentro) {
            decoracaoEmEdicao = null;
        }
    }

    // Verifica se existe uma decoração selecionada para posicionamento.
    if (modoDecoracao && decoracaoSelecionada) {

        // Cria uma nova decoração com as propriedades da selecionada.
        const novaDecoracao = {
            ...decoracaoSelecionada,
            posX: mouseX,
            posY: mouseY
        };

        // Adiciona a nova decoração à lista de decorações colocadas no aquário.
        decoracoesColocadas.push(novaDecoracao);

        // Define a nova decoração como a decoração atualmente em edição.
        decoracaoEmEdicao = novaDecoracao;

        // Desativa o modo de posicionamento e limpa a seleção anterior.
        modoDecoracao = false;
        decoracaoSelecionada = null;

        // Encerra o evento para impedir a execução das próximas ações.
        return;
    }

    // Define as dimensões e a posição da lixeira no aquário.
    const larguraLixeira = 45;
    const alturaLixeira = imagemLixeira.height * (larguraLixeira / imagemLixeira.width);

    const lixeiraX = 10;
    const lixeiraY = canvas.height - alturaLixeira - 12;

    // Verifica se o usuário está no modo de alimentação e clicou sobre a lixeira.
    if (
        modoAlimentacao &&
        mouseX >= lixeiraX &&
        mouseX <= lixeiraX + larguraLixeira &&
        mouseY >= lixeiraY &&
        mouseY <= lixeiraY + alturaLixeira
    ) {
        // Desativa o modo de alimentação.
        modoAlimentacao = false;
        return;
    }

    // Verifica se o modo de alimentação está ativo.
    if (modoAlimentacao) {

        // Cria um novo grão de ração na posição do clique.
        racoes.push({
            x: mouseX,
            y: mouseY,
            velocidade: 1,
            quadro: proximoGrao
        });

        // Exibe no console a quantidade atual de grãos adicionados.
        console.log("Rações adicionadas:", racoes.length);

        // Avança para o próximo tipo de grão de ração.
        proximoGrao++;

        // Reinicia a sequência quando todos os tipos de grãos forem utilizados.
        if (proximoGrao >= graosRacao.length) {
            proximoGrao = 0;
        }

        return;
    }

    // Percorre as sujeiras de trás para frente para verificar onde ocorreu o clique.
    for (let i = sujeiras.length - 1; i >= 0; i--) {
        let sujeira = sujeiras[i];

        // Verifica se o clique aconteceu dentro dos limites de alguma sujeira.
        if (
            mouseX >= sujeira.x &&
            mouseX <= sujeira.x + sujeira.largura &&
            mouseY >= sujeira.y &&
            mouseY <= sujeira.y + sujeira.altura
        ) {
            // Remove a sujeira selecionada da lista.
            sujeiras.splice(i, 1);
            return;
        }
    }

    // Exibe no console as coordenadas do clique quando nenhuma ação anterior é executada.
    console.log("Clique em:", mouseX, mouseY);

});

// Finaliza os arrastes e verifica se algum objeto foi levado até a lixeira
canvas.addEventListener("mouseup", function() {

    // Finaliza os estados de arraste e redimensionamento
    redimensionandoDecoracao = false;
    arrastandoDecoracao = false;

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
        return;
    }

    // Verifica se um peixe está sendo arrastado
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


// 15. INICIALIZAÇÃO DO JOGO

// Inicializa o aquário quando as imagens necessárias terminarem de carregar.
function iniciarAquario() {

    // Verifica se o fundo e os sprites dos peixes já foram carregados.
    if (fundoCarregado && peixesCarregados) {

        // Cria a galeria de peixes disponíveis.
        criarGaleria();

        // Agenda os eventos de criação de sujeira.
        agendarProximaSujeira();

        // Inicia a atualização e a animação do aquário.
        atualizarAquario();
    }
}

// Detecta quando o botão do mouse é pressionado dentro do canvas.
canvas.addEventListener("mousedown", function(event) {

    // Impede interações enquanto as instruções estão abertas
    // ou enquanto os modos de alimentação e decoração estão ativos.
    if (mostrarInstrucoes || modoAlimentacao || modoDecoracao) return;

    // Obtém a posição e as dimensões do canvas na tela.
    const retangulo = canvas.getBoundingClientRect();

    // Converte as coordenadas do mouse para as dimensões internas do canvas.
    const mouseX = (event.clientX - retangulo.left) *
                   (canvas.width / retangulo.width);

    const mouseY = (event.clientY - retangulo.top) *
                   (canvas.height / retangulo.height);

    // Verifica se o usuário clicou na alça de redimensionamento da decoração.
    if (decoracaoEmEdicao) {
        const decoracao = decoracaoEmEdicao;

        // Calcula a posição do canto inferior direito da decoração.
        const x = decoracao.posX + decoracao.largura / 2;
        const y = decoracao.posY + decoracao.altura / 2;

        const tamanhoAlca = 14;

        // Verifica se o clique aconteceu próximo à alça de redimensionamento.
        if (
            mouseX >= x - tamanhoAlca &&
            mouseX <= x + tamanhoAlca &&
            mouseY >= y - tamanhoAlca &&
            mouseY <= y + tamanhoAlca
        ) {

            // Ativa o modo de redimensionamento da decoração.
            redimensionandoDecoracao = true;
            return;
        }
    }

    // Verifica se o usuário clicou dentro da decoração selecionada.
    if (decoracaoEmEdicao) {
        const decoracao = decoracaoEmEdicao;

        // Calcula a posição do canto superior esquerdo da decoração.
        const x = decoracao.posX - decoracao.largura / 2;
        const y = decoracao.posY - decoracao.altura / 2;

        // Verifica se o clique aconteceu dentro dos limites da decoração.
        if (
            mouseX >= x &&
            mouseX <= x + decoracao.largura &&
            mouseY >= y &&
            mouseY <= y + decoracao.altura
        ) {

            // Ativa o modo de arrastar a decoração.
            arrastandoDecoracao = true;
            decoracaoArrastada = decoracao;

            // Guarda a distância entre o clique e o centro da decoração.
            deslocamentoX = mouseX - decoracao.posX;
            deslocamentoY = mouseY - decoracao.posY;

            return;
        }
    }

    // Verifica se o usuário clicou em algum peixe.
    for (let peixe of peixes) {
        if (
            mouseX >= peixe.posX &&
            mouseX <= peixe.posX + peixe.largura &&
            mouseY >= peixe.posY &&
            mouseY <= peixe.posY + peixe.altura
        ) {

            // Define o peixe selecionado para ser arrastado.
            peixeArrastado = peixe;

            // Guarda a distância entre o clique e o canto superior esquerdo do peixe.
            deslocamentoX = mouseX - peixe.posX;
            deslocamentoY = mouseY - peixe.posY;

            break;
        }
    }
});

// Detecta quando o usuário realiza um clique duplo dentro do canvas.
canvas.addEventListener("dblclick", function(event) {

    // Impede a seleção de decorações enquanto as instruções estão abertas
    // ou enquanto os modos de alimentação e decoração estão ativos.
    if (mostrarInstrucoes || modoAlimentacao || modoDecoracao) return;

    // Obtém a posição e as dimensões do canvas na tela.
    const retangulo = canvas.getBoundingClientRect();

    // Converte as coordenadas do clique para as dimensões internas do canvas.
    const mouseX = (event.clientX - retangulo.left) *
                   (canvas.width / retangulo.width);

    const mouseY = (event.clientY - retangulo.top) *
                   (canvas.height / retangulo.height);

    // Percorre as decorações colocadas, começando pela última adicionada.
    for (let i = decoracoesColocadas.length - 1; i >= 0; i--) {
        const decoracao = decoracoesColocadas[i];

        // Calcula a posição do canto superior esquerdo da decoração.
        const x = decoracao.posX - decoracao.largura / 2;
        const y = decoracao.posY - decoracao.altura / 2;

        // Verifica se o clique duplo aconteceu dentro dos limites da decoração.
        if (
            mouseX >= x &&
            mouseX <= x + decoracao.largura &&
            mouseY >= y &&
            mouseY <= y + decoracao.altura
        ) {

            // Define a decoração clicada como a decoração em edição.
            decoracaoEmEdicao = decoracao;
            return;
        }
    }

    // Desmarca a decoração caso o clique duplo aconteça fora de todas elas.
    decoracaoEmEdicao = null;
});

