/*****************************************************************
 * Objetivo: este arquivo tem como objetivo guardar todas as funções
 *           que serão utilizadas para manipular os clientes.
 * Data: 10/09/2025
 * Autor: Leonardo Scotti
 * Versão: 1.0
 ****************************************************************/

let customers = [{
        id: 1,
        name: "Leonardo Scotti",
        email: "leonardo.scotti@email.com",
        telephone: "(11) 98765-4321",
        address: "Rua das Flores, 123, Jardim Primavera, São Paulo, SP, 01234-567",
        registerDate: "2025-09-10T15:30:00",
        active: true
    },
    {
        id: 2,
        name: "Mariana Souza",
        email: "mariana.souza@email.com",
        telephone: "(21) 99876-5432",
        address: "Av. Central, 456, Centro, Rio de Janeiro, RJ, 12345-678",
        registerDate: "2025-08-22T10:15:00",
        active: true
    },
    {
        id: 3,
        name: "Carlos Henrique",
        email: "carlos.henrique@email.com",
        telephone: "(31) 98765-1234",
        address: "Rua das Acácias, 789, Bairro Novo, Belo Horizonte, MG, 23456-789",
        registerDate: "2025-07-18T09:00:00",
        active: true
    },
    {
        id: 4,
        name: "Juliana Lima",
        email: "juliana.lima@email.com",
        telephone: "(41) 97654-3210",
        address: "Rua das Palmeiras, 321, Centro, Curitiba, PR, 34567-890",
        registerDate: "2025-09-01T14:20:00",
        active: true
    },
    {
        id: 5,
        name: "Ricardo Alves",
        email: "ricardo.alves@email.com",
        telephone: "(51) 98765-4321",
        address: "Av. Independência, 654, Bairro Histórico, Porto Alegre, RS, 45678-901",
        registerDate: "2025-08-30T16:45:00",
        active: false
    },
    {
        id: 6,
        name: "Fernanda Castro",
        email: "fernanda.castro@email.com",
        telephone: "(61) 99876-1234",
        address: "QS 403, Conjunto B, Asa Sul, Brasília, DF, 56789-012",
        registerDate: "2025-06-12T11:10:00",
        active: true
    },
    {
        id: 7,
        name: "Gustavo Pereira",
        email: "gustavo.pereira@email.com",
        telephone: "(71) 98765-6789",
        address: "Rua do Comércio, 987, Comércio, Salvador, BA, 67890-123",
        registerDate: "2025-05-25T08:50:00",
        active: true
    },
    {
        id: 8,
        name: "Aline Rocha",
        email: "aline.rocha@email.com",
        telephone: "(85) 97654-9876",
        address: "Rua das Mangueiras, 246, Aldeota, Fortaleza, CE, 78901-234",
        registerDate: "2025-07-05T17:30:00",
        active: true
    },
    {
        id: 9,
        name: "Felipe Martins",
        email: "felipe.martins@email.com",
        telephone: "(27) 98765-4321",
        address: "Av. Vitória, 135, Jardim Camburi, Vitória, ES, 89012-345",
        registerDate: "2025-09-08T13:15:00",
        active: false
    },
    {
        id: 10,
        name: "Camila Fernandes",
        email: "camila.fernandes@email.com",
        telephone: "(19) 99876-5432",
        address: "Rua do Sol, 579, Centro, Campinas, SP, 90123-456",
        registerDate: "2025-08-15T12:00:00",
        active: true
    }
];

const listAll = () => {
    return customers;
}

const findById = (id) => {
    return customers.find(customer => customer.id === id);
}

const findByName = (name) => {
    return customers.find(customer => customer.name === name);
}

const createCustomer = (newCustomer) => {

    const tamArray = customers.length;
    const newId = tamArray > 0 ? customers[tamArray - 1].id + 1 : 1;

    const now = new Date();

    const customerWithId = {
        id: newId,
        ...newCustomer,
        registerDate: now.toISOString(),
        active: true
    }

    customers.push(customerWithId);

    return customerWithId;
}

const updateCustomer = (dataCustomer) => {
    const index = customers.findIndex(customer => customer.id === dataCustomer.id);

    customers[index] = dataCustomer;

    return customers[index];
}

const deleteCustomer = (id) => {
    const index = customers.findIndex(customer => customer.id === id);

    if (index !== -1) {
        const [deletedCustomer] = customers.splice(index, 1);

        return deletedCustomer;
    } else {
        return null;
    }
}

module.exports = {
    listAll,
    findById,
    findByName,
    createCustomer,
    updateCustomer,
    deleteCustomer
}