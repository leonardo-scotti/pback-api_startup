/****************************************************************************************************
 * Objetivo: Este arquivo tem por objetivo iniciar o servidor e dar suas respectivas 'configurações'.
 * Data: 10/09/2025
 * Autor: Leonardo Scotti
 * Versão: 1.0
 ***************************************************************************************************/

const express = require('express');

const CUSTOMERROUTES = require('./src/routes/customersRoutes');
const PRODUCTSROUTES = require('./src/routes/productsRoutes');

const App = express();
App.use(express.json());

const Porta = 8000;

App.get('/api', (req, res) => {
    res.send('API de usuários está funcionando!');
});

App.use('/api/customers', CUSTOMERROUTES);
App.use('/api/products', PRODUCTSROUTES);

App.listen(Porta, () => {
    console.log(`Servidor rodando em http://localhost:${Porta}`);
});