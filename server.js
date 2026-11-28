
const express = require('express');
const path = require('path');

const app = express();
const http = require('http').createServer(app);
const io = require('socket.io')(http);

// Disponibiliza os arquivos da pasta do projeto
app.use(express.static(path.join(__dirname)));

app.get('/', (req, res) => {
    res.sendFile(path.join(__dirname, 'index.html'));
});

io.on('connection', (socket) => {
    console.log('Usuário conectado');

    socket.on('chat message', (data) => {
        io.emit('chat message', data);
    });

    socket.on('disconnect', () => {
        console.log('Usuário desconectado');
    });
});

app.get('/teste-css', (req, res) => {
    res.sendFile(path.join(__dirname, 'style.css'));
});

http.listen(3000, () => {
    console.log('Servidor rodando em http://localhost:3000');
});
