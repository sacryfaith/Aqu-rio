# Jogo de Aquário

## Integrantes
- Lunna Clara Ferreira Santos
- André Luís Dutra Lacerda

## Descrição
O Jogo de Aquário é uma aplicação desenvolvida com HTML, CSS e JavaScript, utilizando o elemento Canvas para criar um aquário interativo. O usuário pode adicionar peixes, alimentá-los, inserir decorações, movimentar e redimensionar objetos, além de acompanhar a geração automática de sujeiras e realizar a limpeza do aquário.

## Instruções de uso
1. Ao iniciar, será exibida uma janela com as instruções do jogo. Clique no botão X para fechá-la.
2. Clique no botão de menu para acessar as opções:
   - Adicionar peixes: escolha um peixe na galeria para adicioná-lo ao aquário.
   - Alimentar: ative o modo de alimentação e clique no aquário para soltar grãos de ração.
   - Decorar: escolha uma decoração na galeria e clique no aquário para posicioná-la.

3. Para movimentar um peixe ou uma decoração, pressione e arraste o objeto com o mouse.
4. Para editar uma decoração, dê um clique duplo sobre ela. É possível movimentá-la ou redimensioná-la pela alça localizada no canto.
5. Para remover um peixe ou uma decoração, arraste o objeto até a lixeira.
6. Para remover sujeiras, basta clicar sobre elas. Para sair do modo de alimentação, clique na lixeira.

## Recursos do Canvas utilizados e suas localizações

`getContext("2d")` 
script.js
Linhas: 3, 663, 835

`imageSmoothingEnabled` 
script.js
Linhas: 4, 894, 969

`clearRect()` 
script.js
atualizarAquario();
Linhas: 970

`drawImage()` 
script.js
desenharPeixe()
atualizarAquario()
criarGaleriaDecoracoes()
Linhas: 425, 679, 851, 973, 977, 1011, 1029, 1064, 1148, 1177

`save()` e `restore()`
script.js
desenharPeixe()
atualizarAquario()
desenharInstrucoes()
Linhas(save): 401, 893, 1060, 1084, 1141
Linhas(restore): 437, 958, 1077, 1131, 1156

`translate()` 
script.js
desenharPeixe()
atualizarAquario()
Linhas: 404, 1144

`rotate()` 
script.js
desenharPeixe()
atualizarAquario()
Linhas: 420, 1145

`scale()`
script.js
desenharPeixe()
Linhas: 423

`fillRect()` e `strokeRect()` 
script.js
desenharInstrucoes()
atualizarAquario()
Linhas(Fill): 898, 907, 950, 1107
Linhas(Stroke): 911, 1090, 1108

`fillText()` e `strokeText()` 
script.js
desenharInstrucoes()
Linhas(Fill): 923, 932, 933, 934, 935, 936,
942, 943, 944, 945, 946, 956
Linhas(Stroke): 920

`beginPath()`, `moveTo()`, `lineTo()` e `stroke()`
script.js
atualizarAquario()
Linhas(Begin): 1111
Linhas(Move): 1113, 1116, 1119, 1122, 1125
Linhas(Line): 1114, 1117, 1120, 1123, 1126
Linhas(Stroke): 1128


`setLineDash()`
script.js
atualizarAquario()
Linhas: 1088, 1098

`globalAlpha` 
script.js
atualizarAquario()
Linhas: 1061

`requestAnimationFrame()`
script.js
atualizarAquario()
Linhas: 1191