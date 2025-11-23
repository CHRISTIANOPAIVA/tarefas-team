const express = require('express');
const http = require('http');
const { Server } = require('socket.io');
const fs = require('fs');
const path = require('path');

const app = express();
const server = http.createServer(app);
const io = new Server(server);

// Em Vercel o sistema de arquivos é somente leitura, exceto /tmp.
// Usamos /tmp quando VERCEL estiver definido para evitar erro de escrita.
const ARQUIVO_DB = process.env.DATA_FILE || path.join(process.env.VERCEL ? '/tmp' : __dirname, 'tarefas.json');
const PORT = process.env.PORT || 3000;

app.use(express.static(__dirname));

let tarefas = [];

// --- PERSISTÊNCIA DE DADOS ---
function carregarTarefas() {
    try {
        if (fs.existsSync(ARQUIVO_DB)) {
            const dados = fs.readFileSync(ARQUIVO_DB);
            tarefas = JSON.parse(dados);
            return;
        }
    } catch (e) {
        console.error('Erro ao ler tarefas salvas:', e);
    }

    // Se não existe ou falhou a leitura, inicia vazio
    tarefas = [];
    salvarTarefas();
}

function salvarTarefas() {
    try {
        fs.mkdirSync(path.dirname(ARQUIVO_DB), { recursive: true });
        fs.writeFileSync(ARQUIVO_DB, JSON.stringify(tarefas, null, 2));
    } catch (e) {
        console.error('Erro ao salvar tarefas:', e);
    }
}

carregarTarefas();

// --- SOCKET.IO ---
io.on('connection', (socket) => {
    // Envia lista ao conectar
    socket.emit('atualizarLista', tarefas);

    // 1. Criar
    socket.on('criarTarefa', (dados) => {
        const novaTarefa = {
            id: Date.now().toString(),
            texto: dados.texto,
            prioridade: dados.prioridade,
            status: 'todo'
        };
        tarefas.push(novaTarefa);
        salvarTarefas();
        io.emit('atualizarLista', tarefas);
        io.emit('notificacao', `Nova tarefa: "${dados.texto}"`);
    });

    // 2. Mover
    socket.on('tarefaMovida', (dados) => {
        const index = tarefas.findIndex(t => t.id === dados.id);
        if (index !== -1) {
            tarefas[index].status = dados.novoStatus;
            salvarTarefas();
            io.emit('atualizarLista', tarefas);
            socket.broadcast.emit('notificacao', `Tarefa movida: "${tarefas[index].texto}"`);
        }
    });

    // 3. Deletar
    socket.on('deletarTarefa', (id) => {
        tarefas = tarefas.filter(t => t.id !== id);
        salvarTarefas();
        io.emit('atualizarLista', tarefas);
    });
});

server.listen(PORT, () => {
    console.log(`Servidor a correr em http://localhost:${PORT}`);
});
