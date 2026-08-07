document.getElementById("cep").addEventListener("blur", (evento)=> {
    const elemento = evento.target
    const cepInformado = elemento.value;

    if(!(cepInformado.length === 8)){
        alert("CEP sem digitos sufucientes")
        return;
    }

    fetch(`https://viacep.com.br/ws/${cepInformado}/json/`)
        .then(response => response.json())
        .then(data =>{

            if (!data.erro) {
                document.getElementById('rua').value = data.logradouro;
                document.getElementById('bairro').value = data.bairro;
                document.getElementById('cidade').value = data.localidade;
                document.getElementById('estado').value = data.uf;
                 salvarDados();
            }
            else{
                alert("CEP não encontrado")
            }
        })
        .catch(error => console.error("erro ao encontrar o cep",error))
})
function salvarDados() {

    const dados = {
        nome: document.getElementById("nome").value,
        cep: document.getElementById("cep").value,
        rua: document.getElementById("rua").value,
        bairro: document.getElementById("bairro").value,
        cidade: document.getElementById("cidade").value,
        estado: document.getElementById("estado").value,
        numero: document.getElementById("numero").value
    };

    localStorage.setItem("endereco", JSON.stringify(dados));

}
document.querySelectorAll("input").forEach(input => {

    input.addEventListener("input", salvarDados);

});

window.addEventListener("load", () => {

    const dadosSalvos = localStorage.getItem("endereco");

    if (dadosSalvos) {

    const dados = JSON.parse(dadosSalvos);

    document.getElementById("nome").value = dados.nome;
    document.getElementById("cep").value = dados.cep;
    document.getElementById("rua").value = dados.rua;
    document.getElementById("bairro").value = dados.bairro;
    document.getElementById("cidade").value = dados.cidade;
    document.getElementById("estado").value = dados.estado;
    document.getElementById("numero").value = dados.numero;

}

});
document.getElementById("formulario").addEventListener("submit", (evento) => {

    evento.preventDefault();

    salvarDados();

    alert("Cadastro salvo com sucesso!");

});

document.getElementById("limpar").addEventListener("click", () => {

    // Limpa todos os campos do formulário
    document.getElementById("formulario").reset();

    // Remove os dados do Local Storage
    localStorage.removeItem("endereco");

    alert("Campos limpos com sucesso!");

});