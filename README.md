# tarefas-team

Kanban simples em tempo real com Node.js + Express + Socket.IO. O servidor serve os arquivos estáticos do diretório raiz e persiste as tarefas em `tarefas.json`.

## Pré-requisitos
- Node.js 18+ e npm instalados.

## Instalação
```bash
npm install
```

## Como rodar
```bash
# opcional: trocar a porta (padrão 3000)
PORT=4000 npm start
```
- O servidor sobe em `http://localhost:<porta>` e grava o estado em `tarefas.json` no mesmo diretório.

## Acesso pelo time na mesma rede
1. Descubra seu IP local (Windows: `ipconfig`, procure IPv4; Linux/macOS: `ip addr`/`ifconfig`).
2. Colegas acessam `http://SEU_IP:<porta>`.
3. Mantenha o servidor ligado enquanto colaboram; o arquivo `tarefas.json` guarda as mudanças.

## URL pública opcional
Para compartilhar fora da LAN, abra um túnel. Exemplo com LocalTunnel (gera uma URL temporária):
```bash
npx localtunnel --port <porta>
```
Compartilhe a URL exibida e deixe o comando rodando.

## Scripts
- `npm start` — inicia `server.js` usando `PORT` (ou 3000 por padrão).

## Link público rápido
1. Rode o app local: `npm start` (ou `PORT=4000 npm start` se quiser outra porta).
2. Em outro terminal, abra um túnel (ex.: porta 3000):
   - Sem instalar: `npx localtunnel --port 3000`
   - Ou instalando global: `npm install -g localtunnel` e depois `lt --port 3000`
3. Use a URL exibida (ex.: `https://algo.loca.lt`) e mantenha o terminal do túnel aberto enquanto a equipe acessa. Para expor outra porta, troque `3000` pelo valor em uso.
