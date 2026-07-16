new TomSelect("#alunoSelect", {
    create: false,
    sortField: {
        field: "text",
        direction: "asc"
    }
});

const form = document.getElementById("provaForm");

form.addEventListener("submit", async function (e) {

    e.preventDefault();

    const confirmacao = confirm(
        "Tem certeza que deseja enviar sua prova?"
    );

    if (!confirmacao) return;

    const aluno = document
        .getElementById("alunoSelect")
        .value;

    if (!aluno) {

        alert("Selecione um aluno.");

        return;
    }

    const partes = aluno.split("|");

    const matricula = partes[0];
    const nome = partes[1];

    const horario =
        new Date().toLocaleString("pt-BR");

    const btn =
        document.getElementById("submitBtn");

    btn.disabled = true;

    btn.innerHTML = "Enviando...";

    try {

        const dados = {

            nome: nome,
            matricula: matricula,
            horario: horario,

            projeto: await converterArquivoBase64("projeto")
        };

        const response = await fetch(
            "https://script.google.com/macros/s/AKfycbyO6Ov1oPJqBWGfHD3Y9IQpKoKFUXajso4GKXGzuoUHsv3Tvkgc06E6izMVQTJ16vWkxw/exec",
            {
                method: "POST",
                body: JSON.stringify(dados)
            }
        );

        const resultado =
            await response.json();

        if (resultado.success) {

            alert("Prova enviada com sucesso!");

            form.reset();

        } else {

            console.error(resultado);

            alert("Erro ao enviar a prova.");
        }

    } catch (erro) {

        console.error(erro);

        alert("Falha de conexão.");

    }

    btn.disabled = false;

    btn.innerHTML = `
        <i class="fa-solid fa-paper-plane"></i>
        Enviar Prova
    `;
});

async function converterArquivoBase64(id) {

    const input =
        document.getElementById(id);

    if (input.files.length === 0) {

        alert("Selecione o arquivo .zip do projeto.");

        throw new Error("Nenhum arquivo selecionado");
    }

    const arquivo =
        input.files[0];

    if (
        !arquivo.name
            .toLowerCase()
            .endsWith(".zip")
    ) {

        alert(
            "Apenas arquivos .zip são permitidos."
        );

        throw new Error(
            "Arquivo inválido"
        );
    }

    return new Promise((resolve) => {

        const reader =
            new FileReader();

        reader.onload = () => {

            const base64 =
                reader.result
                    .split(",")[1];

            resolve(base64);
        };

        reader.readAsDataURL(arquivo);

    });

}