const express = require('express');

const App = express();
App.use(express.json());

const Porta = 8000;

App.get('/api', (req, res) => {
    res.send('API de usuários está funcionando!')
});

App.listen(Porta, () => {
    console.log(`Servidor rodando em http://localhost:${Porta}`)
})

