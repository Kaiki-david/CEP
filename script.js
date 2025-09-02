document.getElementById("cep").addEventListener("blur", (evento) => {
    const elemento = evento.target;
    const cepInformado = elemento.value;

    if (cepInformado.length !== 8) return;

    fetch(`https://viacep.com.br/ws/${cepInformado}/json/`)
        .then(response => response.json())
        .then(data => {
            if (!data.erro) {
                document.getElementById("logradouro").value = data.logradouro;
                document.getElementById("bairro").value = data.bairro;
                document.getElementById("cidade").value = data.localidade;
                document.getElementById("estado").value = data.uf;

                const cepAtual = localStorage.getItem(cepInformado);
                const novoCep = cepAtual === "Tem CEP" ? "Não tem CEP" : "Tem CEP";

                localStorage.setItem(cepInformado, novoCep);
                localStorage.setItem("ultimoCep", cepInformado);
            } else {
                alert("CEP não encontrado.");
            }
        })
        .catch(error => console.error("Erro ao buscar o CEP: ", error));
});

window.addEventListener("load", () => {
    const ultimoCep = localStorage.getItem("ultimoCep");

    if (ultimoCep) {
        document.getElementById("cep").value = ultimoCep;
        document.getElementById("cep").dispatchEvent(new Event("blur"));
    }
});