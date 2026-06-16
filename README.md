# 🌡️ API IoT - Histórico de Sensores

### 📋 Sobre o Projeto
Esta é uma API REST desenvolvida em **Node.js** com **Express 5** para gerenciar e armazenar o histórico de dados vindos de sensores IoT (Internet das Coisas). 

A aplicação permite realizar operações completas de CRUD (Criar, Ler, Atualizar e Deletar) sobre métricas coletadas, como **temperatura**, **umidade** e o **horário** do registro. Os dados são gerenciados em memória dentro de uma lista (Array), simulando o comportamento de um banco de dados para fins de desenvolvimento e testes.

---

### 🛠️ Tecnologias e Dependências
As seguintes ferramentas foram mapeadas no arquivo `package.json` e utilizadas no projeto:

* **[JavaScript (ES6+)](https://developer.mozilla.org/pt-BR/docs/Web/JavaScript):** Linguagem base da aplicação.
* **[Node.js](https://nodejs.org/):** Ambiente de execução do servidor backend.
* **[Express (v5.2.1)](https://expressjs.com/):** Framework web utilizado para estruturar o servidor e gerenciar as requisições HTTP de forma ágil.
* **[CORS (v2.8.6)](https://www.npmjs.com/package/cors):** Middleware configurado para liberar o compartilhamento de recursos entre diferentes origens, permitindo que aplicações Front-end consumam esta API com segurança.

---

### 📌 Rotas da API (Endpoints)

A API escuta na porta `3000` (ou na porta definida pelo ambiente) e possui os seguintes endpoints configurados:

| Método | Endpoint | Descrição | Corpo da Requisição (JSON Payload) |
| :--- | :--- | :--- | :--- |
| **GET** | `/api/dados` | Retorna o histórico completo com todas as leituras de sensores. | Nenhum |
| **GET** | `/api/dados/:id` | Busca e retorna as informações de um registro específico baseado no ID. | Nenhum |
| **POST** | `/api/dados` | Cadastra uma nova leitura de sensor. Gera o ID automaticamente. | `{"temperatura": 22, "umidade": 65, "hora": "11:30"}` |
| **PUT** | `/api/dados/:id` | Atualiza os dados de temperatura, umidade ou hora de um sensor pelo ID. | `{"temperatura": 24, "umidade": 60, "hora
