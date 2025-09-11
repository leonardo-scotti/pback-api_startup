/*****************************************************************
 * Objetivo: este arquivo tem como objetivo guardar todas as rotas 
 *           que serão utilizadas para os produtos.
 * Data: 10/09/2025
 * Autor: Leonardo Scotti
 * Versão: 1.0
 ****************************************************************/

const express = require('express');

const PRODUCTSCONTROLLER = require('../controller/productsController');

const Router = express.Router();

Router.get('/list', PRODUCTSCONTROLLER.getAllProducts);

Router.get('/id/:id', PRODUCTSCONTROLLER.getProductById);

Router.get('/name/:name', PRODUCTSCONTROLLER.getProductByName);

Router.post('/', PRODUCTSCONTROLLER.createProduct);

Router.put('/', PRODUCTSCONTROLLER.updateProduct);

Router.delete('/:id', PRODUCTSCONTROLLER.deleteProduct);

module.exports = Router;