/*****************************************************************
 * Objetivo: este arquivo tem como objetivo guardar todas as rotas 
 *           que serão utilizadas para os clientes.
 * Data: 10/09/2025
 * Autor: Leonardo Scotti
 * Versão: 1.0
 ****************************************************************/

const express = require('express');

const CUSTOMERSCONTROLLER = require('../controller/customersController');

const Router = express.Router();

Router.get('/list', CUSTOMERSCONTROLLER.getAllCustomers);

Router.get('/id/:id', CUSTOMERSCONTROLLER.getCustomerById);

Router.get('/name/:name', CUSTOMERSCONTROLLER.getCustomerByName);

Router.post('/', CUSTOMERSCONTROLLER.createCustomer);

Router.put('/', CUSTOMERSCONTROLLER.updateCustomer);

Router.delete('/:id', CUSTOMERSCONTROLLER.deleteCustomer);

module.exports = Router;