const socket = io();
let itemArrastadoId = null;

// --- SOCKET ---
socket.on('atualizarLista', (tarefas) => {
    limparColunas();
    tarefas.forEach(t => criarElementoTarefa(t));
});

socket.on('notificacao', (msg) => mostrarNotificacao(msg));

// --- DOM ---
function limparColunas() {
    document.getElementById('lista-todo').innerHTML = '';
    document.getElementById('lista-doing').innerHTML = '';
    document.getElementById('lista-done').innerHTML = '';
}

function criarElementoTarefa(tarefa) {
    const div = document.createElement('div');
    div.classList.add('cartao');
    div.id = tarefa.id;
    div.draggable = true;

    // Cor da Prioridade
    const prioridadeClass = tarefa.prioridade ? `p-${tarefa.prioridade}` : 'p-baixa';
    div.classList.add(prioridadeClass);

    const span = document.createElement('span');
    span.innerText = tarefa.texto;

    const btn = document.createElement('button');
    btn.innerText = 'X';
    btn.classList.add('btn-deletar');
    btn.onclick = () => {
        if(confirm("Excluir tarefa?")) socket.emit('deletarTarefa', tarefa.id);
    };

    div.appendChild(span);
    div.appendChild(btn);

    // Eventos Drag
    div.ondragstart = (e) => {
        itemArrastadoId = tarefa.id;
        e.dataTransfer.effectAllowed = 'move';
        div.style.opacity = '0.5';
    };
    div.ondragend = () => {
        div.style.opacity = '1';
        itemArrastadoId = null;
    };

    document.getElementById(`lista-${tarefa.status}`).appendChild(div);
}

// --- ENVIAR ---
function enviarNovaTarefa() {
    const input = document.getElementById('input-nova-tarefa');
    const select = document.getElementById('input-prioridade');
    const texto = input.value.trim();

    if (texto) {
        socket.emit('criarTarefa', { texto: texto, prioridade: select.value });
        input.value = '';
        input.focus();
    }
}

function verificarEnter(e) { if(e.key === "Enter") enviarNovaTarefa(); }

// --- DRAG & DROP ---
function permitirSoltar(e) { e.preventDefault(); }

function soltar(e) {
    e.preventDefault();
    const colunaId = e.currentTarget.id;
    if (itemArrastadoId) {
        socket.emit('tarefaMovida', { id: itemArrastadoId, novoStatus: colunaId });
    }
}

// --- NOTIFICAÇÃO ---
function mostrarNotificacao(msg) {
    const area = document.getElementById('notificacoes');
    const div = document.createElement('div');
    div.classList.add('notificacao-toast');
    div.innerText = msg;
    area.appendChild(div);
    setTimeout(() => div.remove(), 3000);
}
