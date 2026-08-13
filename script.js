let sala = [
    [0, 0, 0, 0, 0, 0],
    [0, 0, 0, 0, 0, 0],
    [0, 0, 0, 0, 0, 0],
    [0, 0, 0, 0, 0, 0],
    [0, 0, 0, 0, 0, 0]
];
// 0 = cadeira livre, 1 = cadeira ocupada
function reservar(linha, coluna, cadeira) {
        // verifica se a cadeira está livre
    if (sala[linha][coluna] === 0) {
        // muda a matriz para 1, indicando que a cadeira está ocupada
        sala[linha][coluna] = 1;
        //mudar a cor da cadeira para vermelho
        cadeira.style.backgroundColor = "red";

        Document.getElementById("mensagem").innertext = "Cadeira reservada com sucesso!";

    }else {
        Document.getElementById("mensagem").innertext = "Cadeira já está ocupada!";
    }
}