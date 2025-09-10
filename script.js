document.addEventListener('DOMContentLoaded', function () {
    const aumentaFonteBotoes = document.querySelectorAll('.aumentar-fonte');
    const diminuiFonteBotoes = document.querySelectorAll('.diminuir-fonte');
    const botaoContraste = document.getElementById('alterna-contraste');
    const botaoAcessibilidade = document.getElementById('botao-acessibilidade');
    const opcoesAcessibilidade = document.getElementById('opcoes-acessibilidade');

    let tamanhoAtualFonte = 1;

    // Aumentar fonte
    aumentaFonteBotoes.forEach(botao => {
        botao.addEventListener('click', function () {
            tamanhoAtualFonte += 0.1;
            document.body.style.fontSize = `${tamanhoAtualFonte}rem`;
        });
    });

    // Diminuir fonte
    diminuiFonteBotoes.forEach(botao => {
        botao.addEventListener('click', function () {
            tamanhoAtualFonte -= 0.1;
            document.body.style.fontSize = `${tamanhoAtualFonte}rem`;
        });
    });

    // Alternar contraste
    botaoContraste.addEventListener('click', function () {
        document.body.classList.toggle('alto-contraste');
    });

    // Mostrar/esconder menu
    botaoAcessibilidade.addEventListener('click', function () {
        opcoesAcessibilidade.classList.toggle('apresenta-lista');
    });
});
