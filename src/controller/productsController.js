/****************************************************************************************
 * Objetivo: este arquivo tem como objetivo ser o 'controlador' das funções dos produtos.
 * Data: 10/09/2025
 * Autor: Leonardo Scotti 
 * Versão: 1.0
 ***************************************************************************************/

const PRODUCTSMODEL = require('../models/productsModel');

const getAllProducts = (req, res) => {
    const products = PRODUCTSMODEL.listAll();

    return res.status(200).json(products);
}

const getProductById = (req, res) => {
    const id = parseInt(req.params.id);

    const product = PRODUCTSMODEL.findById(id);

    if (product) {
        return res.status(200).json(product);
    } else {
        return res.status(400).json({
            message: 'Produto não encontrado!'
        });
    }
}

const getProductByName = (req, res) => {
    const name = req.params.name;

    const product = PRODUCTSMODEL.findByName(name);

    if (product) {
        return res.status(200).json(product);
    } else {
        return res.status(400).json({
            message: 'Produto não encontrado!'
        });
    }
}

const createProduct = (req, res) => {
    const { name, description, price, category, stock, active } = req.body;

    if (!name || !description || !price || !category || !stock || !active) {
        return res.status(400).json({
            message: 'Todas as informações devem ser enviadas (name, description, price, category, stock e active)!'
        });
    } else {
        const newProduct = PRODUCTSMODEL.createProduct({ name, description, price, category, stock, active });

        return res.status(201).json(newProduct);
    }
}

const updateProduct = (req, res) => {
    const { id, name, description, price, category, stock, active } = req.body;

    if (!id ||!name || !description || !price || !category || !stock || !active) {
        return res.status(400).json({
            message: 'Todas as informações devem ser enviadas (name, description, price, category, stock e active)!'
        });
    } else {
        const dataProduct = PRODUCTSMODEL.updateProduct({ id, name, description, price, category, stock, active });

        return res.status(201).json(dataProduct);
    }
}

const deleteProduct = (req, res) => {
    const id = parseInt(req.params.id);

    const deletedProduct = PRODUCTSMODEL.deleteProduct(id);

    if (deletedProduct) {
        return res.status(200).json(deletedProduct);
    } else {
        return res.status(400).json({
            message: 'Informe o ID do usuário corretamente!'
        });
    }
}

module.exports = {
    getAllProducts,
    getProductById,
    getProductByName,
    createProduct,
    updateProduct,
    deleteProduct
}