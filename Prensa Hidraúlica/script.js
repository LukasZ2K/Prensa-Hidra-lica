var displayPressao = document.getElementById("displayPressao");
var barraPressao = document.getElementById("barraPressao");
var statusBadge = document.getElementById("statusBadge");
var mensagemErro = document.getElementById("mensagemErro");
var alertaCritico = document.getElementById("alertaCritico");
var loading = document.getElementById("loading");
var btnSincronizar = document.getElementById("btnSincronizar");

btnSincronizar.addEventListener("click", monitorarPressao);

async function monitorarPressao() {

    loading.classList.remove("d-none");

    mensagemErro.classList.add("d-none");
    alertaCritico.classList.add("d-none");

    displayPressao.style.opacity = "0.5";

    statusBadge.textContent = "SINCRONIZANDO...";
    statusBadge.className = "badge bg-warning";

    try {

        var resposta = await fetch(
            "https://jsonplaceholder.typicode.com/todos/1"
        );

        if (!resposta.ok) {
            throw new Error(
                "Servidor retornou erro " + resposta.status
            );
        }

        var dados = await resposta.json();

        var pressao = Math.floor(Math.random() * 101);

        displayPressao.textContent =
            pressao.toFixed(1) + " BAR";

        displayPressao.classList.remove("offline");

        statusBadge.textContent = "ONLINE";
        statusBadge.className = "badge bg-success";

        barraPressao.style.width = pressao + "%";
        barraPressao.textContent = pressao + "%";
        barraPressao.setAttribute("aria-valuenow", pressao);

        if (pressao >= 80) {

            barraPressao.classList.remove("bg-success");
            barraPressao.classList.add("bg-danger");

            alertaCritico.classList.remove("d-none");

            alertaCritico.textContent =
                "⚠ ATENÇÃO: PRESSÃO CRÍTICA DETECTADA! (" +
                pressao +
                " BAR)";

        } else {

            barraPressao.classList.remove("bg-danger");
            barraPressao.classList.add("bg-success");

            alertaCritico.classList.add("d-none");
        }

    } catch (erro) {

        mensagemErro.classList.remove("d-none");

        mensagemErro.textContent =
            "Erro: " + erro.message;

        displayPressao.textContent = "OFFLINE";

        displayPressao.classList.add("offline");

        statusBadge.textContent = "OFFLINE";
        statusBadge.className = "badge bg-danger";

        barraPressao.style.width = "0%";
        barraPressao.textContent = "0%";
        barraPressao.setAttribute("aria-valuenow", "0");

        alertaCritico.classList.add("d-none");

    } finally {

        loading.classList.add("d-none");

        displayPressao.style.opacity = "1";
    }
}