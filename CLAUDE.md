# tarefas-team (Kanban)

Kanban em tempo real com Node.js + Express + Socket.IO.

## Estrutura
- `server.js`: serve os estáticos da raiz e persiste as tarefas em `tarefas.json`. Porta: `PORT` ou 3000.
- Eventos Socket.IO: o cliente envia `criarTarefa`, `tarefaMovida` e `deletarTarefa`. O servidor responde com `atualizarLista` (lista completa) e `notificacao`.
- Front-end: `index.html`, `script.js`, `style.css` (JS puro, sem build).

## Comandos
`npm install` e depois `npm start`. Não há testes reais (o script `test` é placeholder).

## Notas
- `tarefas.json` são dados de uso. Não apague nem reescreva o arquivo sem pedir.
- Ao criar um evento novo, mantenha o padrão: o servidor altera o array, salva e faz `io.emit('atualizarLista', tarefas)`.
