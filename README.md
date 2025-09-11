# 📦 API Clientes & Produtos

Este projeto é uma API RESTful simples que permite **listar**, **procurar**, **criar**, **alterar** e **deletar** clientes e produtos. Foi desenvolvida utilizando **JavaScript**, **Node.js** e **Express**, ideal para estudos e pequenos projetos backend.

---

## 🚀 Tecnologias Utilizadas
- **JavaScript** – Linguagem de programação principal.  
- **Node.js** – Ambiente de execução para JavaScript no servidor.  
- **Express** – Framework para criação de rotas e gerenciamento de requisições HTTP.

---

## ⚙️ Instalação e Execução

### 1️⃣ Inicie o projeto Node.js  
```bash
npm init
```
Cria o arquivo `package.json`, que guarda as informações do projeto e suas dependências. Siga os passos do terminal (aperte Enter para aceitar os valores padrão, se preferir).

### 2️⃣ Instale o Express
```bash
npm install express
```
Baixa e adiciona o Express como dependência, permitindo criar as rotas e gerenciar as requisições HTTP.

### 3️⃣ Inicie o Servidor
```bash
node .\server.js
```
Executa o arquivo `server.js`, iniciando o servidor local. Você pode acessar a API pelo endereço exibido no terminal (Servidor rodando em `https://localhost:8000`).

---

## ✨ Fucnionalidades Principais
* **Listar clientes e produtos:** Retorna todos os registros armazenados.
* **Procurar clientes e produtos:** Busca registros específicos com base em um identificador (por exemplo, ID).
* **Criar novos registros:** Permite adicionar clientes ou produtos com os dados fornecidos no corpo da requisição.
* **Alterar registros existentes:** Atualiza informações de clientes ou produtos já cadastrados.
* **Deletar registros:** Remove clientes ou produtos do sistema.

---

## 📄 Exemplo de Rotas
| Método | Rota                      | Descrição                       |
|--------|---------------------------|---------------------------------|
| GET    | `/customers/list`         | Lista todos os clientes.        |
| GET    | `/products/list`          | Lista todos os produtos.        |
| GET    | `/customers/id/:id`       | Retorna um usuário pelo ID.     |
| GET    | `/product/id/:id`         | Retorna um produto pelo ID.     |
| GET    | `/customers/name/:name`   | Retorna um usuário pelo Nome.   |
| GET    | `/products/name/:name`    | Retorna um usuário pelo ID.     |
| POST   | `/customers/`             | Cria um novo cliente pelo body. |
| POST   | `/products/`              | Cria um novo produto pelo body. |
| PUT    | `/customers/`             | Atualiza um cliente pelo body.  |
| PUT    | `/products/`              | Atualiza um produto pelo body.  |
| DELETE | `/clientes/:id`           | Deleta um cliente pelo ID.      |
| DELETE | `/products/:id`           | Deleta um produto pelo ID.      |

### Imagens
Para visualizar imagens das rotas, simuladas no Postman, clique [aqui!](./images/)

---

## 👨‍💻 Autor
[Leonardo Scotti](https://www.linkedin.com/in/leonardo-scotti-dev/)