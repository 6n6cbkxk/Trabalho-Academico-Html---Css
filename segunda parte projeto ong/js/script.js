
/* CONVERSOR DE DOAÇÕES */

async function converter() {

    let valor = document.getElementById("valor").value;

    let moeda = document.getElementById("moeda").value;

    let resultado = document.getElementById("resultado");

    if (valor <= 0 || valor === "") {

        resultado.innerHTML = "Digite um valor válido!";

        return;
    }

    try {

        let resposta = await fetch(
            "https://economia.awesomeapi.com.br/json/last/BRL-" + moeda
        );

        let dados = await resposta.json();

        let cotacao = dados["BRL" + moeda].bid;

        let conversao = valor / cotacao;

        resultado.innerHTML =
            "Sua doação equivale a " +
            conversao.toFixed(2) + " " + moeda;

    } catch (erro) {

        resultado.innerHTML = "Erro ao consultar a cotação.";

    }

}


/* BUSCAR CEP */

async function buscarCEP() {

    let cep = document.getElementById("cep").value;

    cep = cep.replace(/\D/g, "");

    if (cep.length !== 8) {

        alert("Digite um CEP válido!");

        return;
    }

    try {

        let resposta = await fetch(
            "https://viacep.com.br/ws/" + cep + "/json/"
        );

        let dados = await resposta.json();

        if (dados.erro) {

            alert("CEP não encontrado!");

            return;
        }

        document.getElementById("endereco").value =
            dados.logradouro + ", " +
            dados.bairro + ", " +
            dados.localidade + " - " +
            dados.uf;

    } catch (erro) {

        alert("Erro ao buscar o CEP!");

    }

}


/* CADASTRO DE VOLUNTÁRIO */

document.getElementById("formulario").addEventListener("submit", function(event) {

    event.preventDefault();

    let nome = document.getElementById("nome").value;

    let email = document.getElementById("email").value;

    let mensagem = document.getElementById("mensagem");

    if (nome === "" || email === "") {

        mensagem.innerHTML = "Preencha todos os campos!";

        return;
    }

    mensagem.innerHTML =
        "Obrigado, " + nome + "! Seu cadastro foi realizado.";

    document.getElementById("formulario").reset();

});


/* MAPA INTERATIVO */

let mapa = L.map('mapa-ong').setView([-6.89, -38.56], 13);

L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png', {

    attribution: '© OpenStreetMap'

}).addTo(mapa);

L.marker([-6.89, -38.56]).addTo(mapa)

    .bindPopup('Projeto Um Amanhã - Localização ilustrativa')

    .openPopup();
