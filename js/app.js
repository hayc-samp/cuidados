const input = document.querySelector("#tarefa");
const botao = document.querySelector("#btnAdicionar");
const lista = document.querySelector("#lista");

let filtro = "todos";
let tarefas = JSON.parse(localStorage.getItem("cuidados")) || [];

const salvar = () =>
    localStorage.setItem("cuidados", JSON.stringify(tarefas));

const stats = () => {
    const total = tarefas.length;
    const concluidas = tarefas.filter(t => t.concluida).length;

    document.querySelector("#totalCount").textContent = total;
    document.querySelector("#pendenteCount").textContent = total - concluidas;
    document.querySelector("#concluidaCount").textContent = concluidas;
};

function render() {
    lista.innerHTML = "";

    let dados = tarefas.filter(t =>
        filtro === "pendentes" ? !t.concluida :
        filtro === "concluidas" ? t.concluida :
        true
    );

    if (!dados.length) {
        lista.innerHTML =
            `<tr><td colspan="2" class="vazio">Nenhum item encontrado 🌿</td></tr>`;
        return stats();
    }

    dados.forEach(t => {
        const tr = document.createElement("tr");
        if (t.concluida) tr.classList.add("concluida");

        tr.innerHTML = `
            <td>
                ${t.texto}
                <span class="${t.concluida ? "tag-concluida" : "tag-pendente"}">
                    ${t.concluida ? "Feito" : "Pendente"}
                </span>
            </td>
            <td>
                <button class="c">✔</button>
                <button class="r">❌</button>
            </td>
        `;

        tr.querySelector(".c").onclick = () => {
            t.concluida = !t.concluida;
            salvar(); render();
        };

        tr.querySelector(".r").onclick = () => {
            tarefas = tarefas.filter(x => x.id !== t.id);
            salvar(); render();
        };

        lista.appendChild(tr);
    });

    stats();
}

function add() {
    const txt = input.value.trim();
    if (!txt) return alert("Digite uma tarefa!");

    tarefas.push({ id: Date.now(), texto: txt, concluida: false });
    input.value = "";
    salvar(); render();
}

botao.onclick = add;

input.onkeydown = e => e.key === "Enter" && add();

document.querySelectorAll(".btn-filtro").forEach(b =>
    b.onclick = () => {
        document.querySelectorAll(".btn-filtro")
            .forEach(x => x.classList.remove("ativo"));

        b.classList.add("ativo");
        filtro = b.dataset.filtro;
        render();
    }
);

render();