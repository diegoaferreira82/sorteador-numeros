function sortear() {
    let quantidade = parseInt(document.getElementById('quantidade').value);
    let de = parseInt(document.getElementById('de').value);
    let ate = parseInt(document.getElementById('ate').value);
    let sorteados = [];

    let numero;

    for (let contador = 1; contador <= quantidade; contador++) {
        numero = obterNumeroAleatorio(de, ate);
        if (!sorteados.includes(numero)) {
            sorteados.push(numero);
        } else {
            numero = obterNumeroAleatorio(de, ate);
        }
    }

    let labelResultado = document.getElementById('resultado');
    labelResultado.innerHTML = `<label class="texto__paragrafo">Números sorteados:  ${sorteados}</label>`;
    document.getElementById('btn-reiniciar').classList.remove("container__botao-desabilitado");// = 'container__botao';
    document.getElementById('btn-reiniciar').classList.add("container__botao");
}

function obterNumeroAleatorio(min, max) {
    return parseInt(Math.random() * (max - min + 1)) + min;
}

function reiniciar() {
    document.getElementById('resultado').innerHTML = '<label class="texto__paragrafo">Números sorteados:  nenhum até agora</label>';
    document.getElementById('quantidade').value = '';
    document.getElementById('de').value = '';
    document.getElementById('ate').value = '';
    document.getElementById('btn-reiniciar').classList.remove("container__botao");// = 'container__botao';
    document.getElementById('btn-reiniciar').classList.add("container__botao-desabilitado");
}