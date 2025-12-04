# 🐾 Plataforma de Adoção de Pets

Uma plataforma completa e moderna para adoção de animais de estimação, desenvolvida com React e Node.js.

## ✨ Funcionalidades

- 🔐 **Autenticação JWT** - Sistema completo de login e registro
- 🐕 **CRUD Completo de Pets** - Criar, ler, atualizar e deletar pets
- 🔍 **Busca e Filtros** - Buscar pets por nome, espécie e status
- ❤️ **Sistema de Adoção** - Adotar pets disponíveis
- 👤 **Perfil de Usuário** - Gerenciar perfil e ver pets adotados
- 📱 **Design Responsivo** - Interface moderna e responsiva

## 🚀 Tecnologias

### Backend
- Node.js
- Express
- JWT (jsonwebtoken)
- bcryptjs
- CORS

### Frontend
- React
- React Router
- Axios
- Tailwind CSS
- Vite

## 📦 Instalação

### Instalação Rápida (Recomendado)

Na raiz do projeto, instale todas as dependências de uma vez:

```bash
npm run install:all
```

### Instalação Manual

#### Backend

```bash
cd backend
npm install
```

O arquivo `.env` já foi criado automaticamente. Se necessário, você pode editá-lo:

```
JWT_SECRET=seu_secret_jwt_super_seguro_aqui_2024
PORT=5000
```

#### Frontend

```bash
cd frontend
npm install
```

## 🚀 Como Executar

### ⚡ Iniciar Ambos Simultaneamente (Recomendado)

Na raiz do projeto, execute:

```bash
npm run dev
```

Isso iniciará o backend e frontend ao mesmo tempo em um único terminal! 🎉

**Ou use os scripts:**
- Windows: `start.bat` (duplo clique ou execute no terminal)
- Linux/Mac: `./start.sh` ou `bash start.sh`

### Opção 2: Iniciar Separadamente

**Backend:**
```bash
cd backend
npm start
# ou para desenvolvimento com auto-reload
npm run dev
```

**Frontend (em outro terminal):**
```bash
cd frontend
npm run dev
```

O frontend estará disponível em `http://localhost:3000` e o backend em `http://localhost:5000`.

## 📝 Estrutura do Projeto

```
pet-adoption-platform/
├── backend/
│   ├── data/          # Arquivos JSON (usuários e pets)
│   ├── middleware/     # Middleware de autenticação
│   ├── models/         # Modelos de dados
│   ├── routes/         # Rotas da API
│   └── server.js       # Servidor principal
├── frontend/
│   ├── src/
│   │   ├── components/ # Componentes React
│   │   ├── context/    # Context API (Auth)
│   │   ├── pages/      # Páginas da aplicação
│   │   └── App.jsx     # Componente principal
│   └── ...
└── README.md
```

## 🔑 Endpoints da API

### Autenticação
- `POST /api/auth/register` - Registrar novo usuário
- `POST /api/auth/login` - Fazer login

### Pets
- `GET /api/pets` - Listar todos os pets (com filtros)
- `GET /api/pets/:id` - Buscar pet por ID
- `POST /api/pets` - Criar novo pet (requer autenticação)
- `PUT /api/pets/:id` - Atualizar pet (requer autenticação)
- `DELETE /api/pets/:id` - Deletar pet (requer autenticação)
- `POST /api/pets/:id/adopt` - Adotar pet (requer autenticação)

### Usuários
- `GET /api/users/me` - Obter perfil do usuário (requer autenticação)
- `GET /api/users/me/pets` - Obter pets do usuário (requer autenticação)
- `GET /api/users/me/adoptions` - Obter pets adotados (requer autenticação)
- `PUT /api/users/me` - Atualizar perfil (requer autenticação)

## 🎨 Funcionalidades Principais

1. **Home Page** - Página inicial com informações sobre a plataforma
2. **Listagem de Pets** - Visualizar todos os pets disponíveis com filtros
3. **Detalhes do Pet** - Ver informações completas e adotar
4. **Meus Pets** - Gerenciar pets cadastrados pelo usuário
5. **Adicionar Pet** - Formulário para cadastrar novo pet
6. **Perfil** - Editar informações do usuário e ver adoções

## 🔒 Segurança

- Senhas são hasheadas com bcrypt
- Tokens JWT com expiração de 7 dias
- Middleware de autenticação para rotas protegidas
- Validação de propriedade para edição/deleção de pets

## 📄 Licença

Este projeto é open source e está disponível para uso livre.

---

Desenvolvido com ❤️ para ajudar animais a encontrarem um lar
