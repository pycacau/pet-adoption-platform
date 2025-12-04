# 🚀 Guia Rápido de Instalação

## Passo a Passo

### 1. Instalar Todas as Dependências

Na raiz do projeto, execute:

```bash
npm run install:all
```

Isso instalará as dependências do projeto raiz, backend e frontend automaticamente! ✨

### 2. Configurar Variáveis de Ambiente

O arquivo `.env` já foi criado automaticamente na pasta `backend`. Se necessário, você pode editá-lo:

```
JWT_SECRET=seu_secret_jwt_super_seguro_aqui_2024
PORT=5000
```

### 3. Iniciar Tudo de Uma Vez! 🎉

Na raiz do projeto, execute:

```bash
npm run dev
```

Isso iniciará o backend e frontend simultaneamente em um único comando!

### Alternativa: Instalação Manual

Se preferir instalar manualmente:

**Backend:**
```bash
cd backend
npm install
npm run dev
```

**Frontend (em outro terminal):**
```bash
cd frontend
npm install
npm run dev
```

### URLs

- Frontend: `http://localhost:3000`
- Backend: `http://localhost:5000`

## ✅ Pronto!

Agora você pode acessar a aplicação em `http://localhost:3000`

### Primeiros Passos:

1. Crie uma conta clicando em "Cadastrar"
2. Faça login
3. Adicione um pet clicando em "+ Adicionar Pet"
4. Explore os pets disponíveis na página "Ver Pets"
5. Adote um pet clicando em "Adotar Pet" na página de detalhes

## 🎨 Recursos

- ✅ Autenticação completa (Login/Registro)
- ✅ CRUD completo de pets
- ✅ Sistema de adoção
- ✅ Filtros e busca
- ✅ Perfil de usuário
- ✅ Interface moderna e responsiva

## 📝 Notas

- Os dados são armazenados em arquivos JSON na pasta `backend/data/`
- Os tokens JWT expiram em 7 dias
- Você precisa estar autenticado para adicionar, editar ou deletar pets
- Apenas o dono do pet pode editá-lo ou deletá-lo
