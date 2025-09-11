/****************************************************************************************
 * Objetivo: este arquivo tem como objetivo ser o 'controlador' das funções dos clientes.
 * Data: 10/09/2025
 * Autor: Leonardo Scotti 
 * Versão: 1.0
 ***************************************************************************************/

const CUSTOMERSMODEL = require('../models/customerModel');

const getAllCustomers = (req, res) => {
    const customers = CUSTOMERSMODEL.listAll();

    return res.status(200).json(customers);
}

const getCustomerById = (req, res) => {
    const id = parseInt(req.params.id);

    const customer = CUSTOMERSMODEL.findById(id);

    if (customer) {
        return res.status(200).json(customer);
    } else {
        res.status(404).json({
            message: 'Usuário não encontrado!'
        });
    }
}

const getCustomerByName = (req, res) => {
    const name = req.params.name;

    const customer = CUSTOMERSMODEL.findByName(name);

    if (customer) {
        return res.status(200).json(customer);
    } else {
        res.status(400).json({
            message: 'Usuário não encontrado!'
        });
    }
}

const createCustomer = (req, res) => {
    const { name, email, telephone, address } = req.body;

    if (!name || !email || !telephone || !address) {
        res.status(400).json({
            message: 'Todas as informações devem ser enviadas corretamente!'
        });
    } else {
        const newCustomer = CUSTOMERSMODEL.createCustomer({ name, email, telephone, address });

        return res.status(201).json(newCustomer);
    }
}

const updateCustomer = (req, res) => {
    const { id, name, email, telephone, address, registerDate, active } = req.body;

    if (!id || !name || !email || !telephone || !address || !registerDate || !active) {
        res.status(400).json({
            message: 'Todas as informações devem ser enviadas (id, name, email, telephone, address, registerDate e active)!'
        });
    } else {
        const dataCustomer = CUSTOMERSMODEL.updateCustomer({ id, name, email, telephone, address, registerDate, active });

        return res.status(200).json(dataCustomer);
    }
}

const deleteCustomer = (req, res) => {
    const id = parseInt(req.params.id);

    const deletedCustomer = CUSTOMERSMODEL.deleteCustomer(id);

    if (deletedCustomer) {
        return res.status(200).json(deletedCustomer);
    } else {
        res.status(400).json({
            message: 'Informe o ID do usuário corretamente!'
        })
    }
}

module.exports = {
    getAllCustomers,
    getCustomerById,
    getCustomerByName,
    createCustomer,
    updateCustomer,
    deleteCustomer
}