/*****************************************************************
 * Objetivo: este arquivo tem como objetivo guardar todas as funções
 *           que serão utilizadas para manipular os produtos.
 * Data: 10/09/2025
 * Autor: Leonardo Scotti
 * Versão: 1.0
 ****************************************************************/

let products = [{
        id: 1,
        name: "Notebook",
        description: "Notebook com processador i7 e placa de vídeo GTX 1660 Ti",
        price: 7500.00,
        category: "Informatica",
        stock: 15,
        active: true
    },
    {
        id: 2,
        name: "Smartphone",
        description: "Smartphone com tela de 6,5 polegadas e 128GB de armazenamento",
        price: 3200.00,
        category: "Eletronicos",
        stock: 30,
        active: true
    },
    {
        id: 3,
        name: "Camiseta",
        description: "Camiseta leve e respirável para prática de esportes",
        price: 120.00,
        category: "Roupas",
        stock: 50,
        active: false
    },
    {
        id: 4,
        name: "Tenis",
        description: "Tênis confortável com amortecimento avançado",
        price: 450.00,
        category: "Calcados",
        stock: 20,
        active: true
    },
    {
        id: 5,
        name: "Fone",
        description: "Fone sem fio com bateria de 20 horas",
        price: 350.00,
        category: "Eletronicos",
        stock: 40,
        active: false
    },
    {
        id: 6,
        name: "Cadeira",
        description: "Cadeira ergonômica com suporte lombar e reclinação",
        price: 950.00,
        category: "Moveis",
        stock: 10,
        active: true
    },
    {
        id: 7,
        name: "Smartwatch",
        description: "Relógio inteligente com monitor de frequência cardíaca",
        price: 700.00,
        category: "Eletronicos",
        stock: 25,
        active: true
    },
    {
        id: 8,
        name: "Livro",
        description: "Aprenda JavaScript do básico ao avançado",
        price: 80.00,
        category: "Livros",
        stock: 100,
        active: true
    },
    {
        id: 9,
        name: "Mochila",
        description: "Mochila resistente com compartimentos para laptop",
        price: 200.00,
        category: "Acessorios",
        stock: 35,
        active: false
    },
    {
        id: 10,
        name: "Caneta",
        description: "Caneta esferográfica premium com tinta azul",
        price: 45.00,
        category: "Papelaria",
        stock: 60,
        active: true
    }
];

const listAll = () => {
    return products;
}

const findById = (id) => {
    return products.find(product => product.id === id);
}

const findByName = (name) => {
    return products.find(product => product.name === name);
}

const createProduct = (newProduct) => {
    const tamArray = products.length;
    const newId = tamArray > 0 ? products[tamArray - 1].id + 1 : 1;

    const productWithId = {
        id: newId,
        ...newProduct
    };

    products.push(productWithId);

    return productWithId;
}

const updateProduct = (dataProduct) => {
    const index = products.findIndex(product => product.id === dataProduct.id);

    products[index] = dataProduct;

    return products[index];
}

const deleteProduct = (id) => {
    const index = products.findIndex(product => product.id === id);

    if (index !== -1) {
        const [deletedProduct] = products.splice(index, 1);

        return deletedProduct;
    } else {
        return null;
    }
}

module.exports = {
    listAll,
    findById,
    findByName,
    createProduct,
    updateProduct,
    deleteProduct
}