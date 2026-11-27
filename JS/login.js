

const Nome_Do_Usuario = document.getElementById("Nome");
const CPF_Do_Usuario = document.getElementById("CPF");
const Data_De_Nascimento_Do_Usuario = document.getElementById("Data_De_Nascimento");
const Foto_Input = document.getElementById("Foto");
const Preview = document.getElementById("Preview");
const Formulario = document.getElementById("Formulario");
const Mais_Da_Foto = document.getElementById("Mais");


CPF_Do_Usuario.addEventListener("input", function () {
    let valor = CPF_Do_Usuario.value.replace(/\D/g, "");
    valor = valor.substring(0, 11);
    valor = valor.replace(/(\d{3})(\d)/, "$1.$2");
    valor = valor.replace(/(\d{3})(\d)/, "$1.$2");
    valor = valor.replace(/(\d{3})(\d{1,2})$/, "$1-$2");
    CPF_Do_Usuario.value = valor;
});

Foto_Input.addEventListener("change", function () {
    const arquivo = Foto_Input.files[0];
    if (arquivo) {
        if (!arquivo.type.startsWith("image/")) {
            alert("Selecione um arquivo de imagem válido.");
            Foto_Input.value = "";
            return;
        }

        const leitor = new FileReader();

        leitor.onload = function (e) {
            Preview.src = e.target.result;
            Preview.style.display = "block";
            Mais_Da_Foto.style.display = "none";
        };

        leitor.readAsDataURL(arquivo);
    }
});

Formulario.addEventListener("submit", function (event) {
    event.preventDefault();

    const Nome = Nome_Do_Usuario.value.trim();
    const Nascimento = Data_De_Nascimento_Do_Usuario.value;
    const Numero_De_CPF = CPF_Do_Usuario.value.replace(/\D/g, "");

    if (Nome.split(/\s+/).length < 2) {
        alert("Digite seu nome e sobrenome.");
        return;
    }

    if (Numero_De_CPF.length !== 11) {
        alert("Digite um CPF válido com 11 números.");
        return;
    }

    if (!Nascimento) {
        alert("Informe sua data de nascimento.");
        return;
    }

    if (!Foto_Input.files.length) {
        alert("Selecione uma foto de perfil.");
        return;
    }

    alert("Cadastro preenchido com sucesso!");

    Formulario.reset();
    Preview.src = "";
    Preview.style.display = "none";
    Mais_Da_Foto.style.display = "block";

});
