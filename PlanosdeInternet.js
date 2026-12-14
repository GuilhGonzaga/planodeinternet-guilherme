const formulario = document.getElementById("formulario");

const nome = document.getElementById("nome");
const plano = document.getElementById("plano");
const adicional = document.getElementById("adicional");
const resultado = document.getElementById("resultado");

formulario.addEventListener("submit", function(event) {

    event.preventDefault();

    const nomeCliente = nome.value.trim();
    const valorPlano = plano.value;
    const valorAdicional = adicional.value;

    if (nomeCliente === "" || valorPlano === "" || valorAdicional === "") {

        resultado.textContent = "Erro! Preencha todos os campos para realizar a simulação.";
        resultado.style.color = "red";

    } else {

        const precoPlano = parseFloat(valorPlano);
        const precoAdicional = parseFloat(valorAdicional);

        const valorTotal = precoPlano + precoAdicional;

        const nomePlano = plano.options[plano.selectedIndex].text;

        const nomeAdicional = adicional.options[adicional.selectedIndex].text;

        const formatarMoeda = (valor) => {
            return valor.toLocaleString("pt-BR", {
                style: "currency",
                currency: "BRL"
            });
        };

        resultado.textContent =
            "Simulação realizada com sucesso! " +
            "Cliente: " + nomeCliente + " | " +
            "Plano: " + nomePlano + " | " +
            "Serviço adicional: " + nomeAdicional + " | " +
            "Valor mensal total: " + formatarMoeda(valorTotal);

        resultado.style.color = "green";
    }
});

formulario.addEventListener("reset", function() {

    resultado.textContent = "";
    resultado.style.color = "black";

});
