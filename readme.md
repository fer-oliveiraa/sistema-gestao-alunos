# CRUD de Alunos (Gerenciador de Alunos)

## 📝 Descrição da Atividade 
Este projeto implementa um sistema CRUD (Criar, Ler, Atualizar, Deletar) simples para gerenciamento de registros de alunos no frontend, utilizando JavaScript puro.

O foco principal da entrega foi a implementação da função de **Atualização (`PUT`/`PATCH`)** dos dados, integrando o formulário de adição/criação com o modo de edição.

## ⚙️ Tecnologias Utilizadas
* **Frontend:** HTML5, CSS3 e JavaScript
* **Comunicação:** Fetch API
* **Backend (API):** Consome uma API RESTful (configurada em `http://localhost:3000/alunos`).

## 🚀 Como Executar

1.  **Inicie o Backend (API):**
    É necessário que o servidor da API esteja rodando na porta `3000` (conforme configurado em `script.js`). Certifique-se de iniciar o seu projeto Node.js/Express (ou `json-server` para testes).

2.  **Inicie o Frontend:**
    Abra o arquivo `index.html` diretamente no seu navegador.

## Funcionalidades Implementadas
* **Criação:** Adiciona novos alunos (Método POST).
* **Leitura:** Lista todos os alunos (Método GET).
* **Atualização:** Ao clicar em "Editar", preenche o formulário e permite enviar as alterações (Método PUT).
* **Exclusão:** Permite remover um aluno da lista (Método DELETE).