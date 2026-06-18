const input = document.getElementById("tarefa");
const botao = document.getElementById("btnAdicionar");
const lista = document.getElementById("lista");

let filtro = "todos";
let tarefas = JSON.parse(localStorage.getItem("cuidados")) || [];

function salvar() {
    localStorage.setItem("cuidados", JSON.stringify(tarefas));
}

function render() {
    lista.innerHTML = "";

    let dados = tarefas.filter(t =>
        filtro === "pendentes" ? !t.concluida :
        filtro === "concluidas" ? t.concluida : true
    );

    if (!dados.length) {
        lista.innerHTML = `<tr><td colspan="2">Nenhum cuidado cadastrado 🌿</td></tr>`;
        return;
    }

    dados.forEach(t => {
        lista.innerHTML += `
            <tr>
                <td>${t.texto} ${t.concluida ? "✅" : "⏳"}</td>
                <td>
                    <button onclick="concluir(${t.id})">✔</button>
                    <button onclick="remover(${t.id})">❌</button>
                </td>
            </tr>
        `;
    });
}

function adicionar() {
    const texto = input.value.trim();

    if (!texto) {
        alert("Digite uma atividade!");
        return;
    }

    tarefas.push({
        id: Date.now(),
        texto,
        concluida: false
    });

    input.value = "";
    salvar();
    render();
}

function concluir(id) {
    const tarefa = tarefas.find(t => t.id === id);
    tarefa.concluida = !tarefa.concluida;
    salvar();
    render();
}

function remover(id) {
    tarefas = tarefas.filter(t => t.id !== id);
    salvar();
    render();
}

botao.addEventListener("click", adicionar);
input.addEventListener("keypress", e => {
    if (e.key === "Enter") adicionar();
});

render();