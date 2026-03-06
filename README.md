# Sistema de Cadastro de Usuários - Projeto QS 2

Aplicação completa com Frontend + Backend API implementada com arquitetura MVC em Node.js.

## 📚 Objetivo

Desenvolver uma aplicação web para cadastro de usuários, permitindo criar, listar, atualizar e deletar usuários através de uma API RESTful integrada ao frontend.

## 🏗️ Arquitetura MVC

| Camada | Responsabilidade | Arquivos |
|--------|------------------|----------|
| **View** | Interface do usuário (HTML/CSS/JS) | `public/index.html`, `public/script.js` |
| **Controller** | Lógica da API e rotas | `src/controllers/userController.js` |
| **Model** | Estrutura e validação de dados | `src/models/User.js` |
| **Data** | Simulação do banco de dados | `src/data/data.js` |
| **Server** | Configuração do servidor | `server.js` |

## 📦 Estrutura de Pastas

```
projeto-iff-aula-qc/
│
├── public/
│   ├── index.html          # Frontend HTML
│   └── script.js           # JavaScript do frontend
│
├── src/
│   ├── controllers/
│   │   └── userController.js   # Controlador de usuários
│   ├── models/
│   │   └── User.js             # Modelo User
│   └── data/
│       └── data.js             # Banco de dados simulado
│
├── server.js               # Servidor Express
├── package.json            # Dependências do projeto
├── .gitignore              # Arquivos ignorados pelo Git
└── README.md               # Este arquivo
```

## 🚀 Como Executar

### 1. Instalar Dependências

```bash
npm install
```

### 2. Iniciar o Servidor

```bash
npm start
```

Ou em modo desenvolvimento com auto-reload:

```bash
npm run dev
```

### 3. Acessar a Aplicação

Abra o navegador e acesse:
- **Frontend**: `http://localhost:3000`
- **API**: `http://localhost:3000/api/users`

## 📡 Endpoints da API

| Método | Rota | Descrição |
|--------|------|-----------|
| **GET** | `/api/users` | Listar todos os usuários |
| **GET** | `/api/users/:id` | Obter um usuário específico |
| **POST** | `/api/users` | Criar novo usuário |
| **PUT** | `/api/users/:id` | Atualizar um usuário |
| **DELETE** | `/api/users/:id` | Deletar um usuário |

### Exemplo de Request (POST)

```bash
curl -X POST http://localhost:3000/api/users \
  -H "Content-Type: application/json" \
  -d '{
    "name": "João Silva",
    "email": "joao@example.com",
    "password": "senha123"
  }'
```

## ✅ Funcionalidades Implementadas

- ✅ Formulário de cadastro com validação
- ✅ Listagem de usuários em tempo real
- ✅ Criar usuários (POST)
- ✅ Ler usuários (GET)
- ✅ Atualizar usuários (PUT)
- ✅ Deletar usuários (DELETE)
- ✅ Validação de e-mail duplicado
- ✅ Validação de senha mínima
- ✅ Interface responsiva
- ✅ Mensagens de sucesso/erro
- ✅ Armazenamento em memória

## 🛡️ Validações

### Frontend
- Campos obrigatórios
- Formato de e-mail válido
- Confirmação de senha
- Escapamento de HTML para segurança

### Backend
- Validação de dados obrigatórios
- Validação de formato de e-mail
- Verificação de e-mail duplicado
- Senha mínima de 6 caracteres
- Tratamento de erros globais

## 📝 Modelo de Dados

```javascript
{
    id: Number,                 // ID único
    name: String,              // Nome do usuário
    email: String,             // E-mail único
    password: String,          // Senha (mínimo 6 caracteres)
    is_active: Boolean,        // Status do usuário (padrão: true)
    created_at: Date,          // Data de criação
    updated_at: Date           // Data da última atualização
}
```

## 🔧 Tecnologias Utilizadas

- **Frontend**: HTML5, CSS3, JavaScript (Vanilla)
- **Backend**: Node.js, Express.js
- **Middleware**: CORS, Body Parser
- **Arquitetura**: MVC (Model-View-Controller)
- **Banco de Dados**: Simulado em memória

## 📋 Critérios de Aceitação Atendidos

- ✅ API desenvolvida com arquitetura orientada a objetos
- ✅ Sistema salvando dados do usuário
- ✅ Sistema listando usuários cadastrados
- ✅ Frontend integrado ao backend
- ✅ Validações implementadas
- ✅ Mensagens de erro claras e objetivas
- ✅ Código segue padrão MVC
- ✅ Interface responsiva e amigável

## 🎓 Conceitos Aprendidos

1. **Arquitetura MVC**: Separação de responsabilidades
2. **API RESTful**: Design de endpoints seguindo padrões REST
3. **Validação de Dados**: Frontend e backend
4. **Tratamento de Erros**: Mensagens claras ao usuário
5. **CRUD Operations**: Create, Read, Update, Delete
6. **ES Modules**: Importação e exportação de módulos
7. **Async/Await**: Operações assíncronas com fetch
8. **CORS**: Comunicação entre frontend e backend

## 📞 Contato & Suporte

Para dúvidas ou problemas, consulte a documentação do projeto ou entre em contato com o responsável.

## 📄 Licença

ISC

---

**Desenvolvido como atividade de aprendizado - IFF - Engenharia de Software**
