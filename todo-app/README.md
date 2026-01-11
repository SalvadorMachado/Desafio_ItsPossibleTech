# 📋 To-Do List - Aplicação Full-Stack

Uma aplicação completa de Lista de Tarefas desenvolvida com **Node.js**, **Express**, **MongoDB** no backend e **React** com **Vite** e **Tailwind CSS** no frontend.

![Node.js](https://img.shields.io/badge/Node.js-v18+-green?logo=node.js)
![React](https://img.shields.io/badge/React-v18+-blue?logo=react)
![MongoDB](https://img.shields.io/badge/MongoDB-v6+-green?logo=mongodb)
![Tailwind CSS](https://img.shields.io/badge/Tailwind_CSS-v3+-blue?logo=tailwindcss)

---

## 📁 Estrutura do Projeto

```
todo-app/
├── backend/                    # Servidor Node.js + Express + MongoDB
│   ├── src/
│   │   ├── config/
│   │   │   └── database.js     # Configuração do MongoDB
│   │   ├── models/
│   │   │   └── Task.js         # Modelo Mongoose da Tarefa
│   │   ├── controllers/
│   │   │   └── taskController.js # Lógica de negócio
│   │   ├── routes/
│   │   │   └── taskRoutes.js   # Rotas da API
│   │   └── app.js              # Configuração do Express
│   ├── server.js               # Ponto de entrada
│   ├── package.json
│   ├── .env                    # Variáveis de ambiente
│   └── .env.example
│
├── frontend/                   # React + Vite + Tailwind CSS
│   ├── src/
│   │   ├── components/
│   │   │   ├── Header.jsx      # Cabeçalho
│   │   │   ├── TaskForm.jsx    # Formulário de adição
│   │   │   ├── TaskItem.jsx    # Item individual
│   │   │   ├── TaskList.jsx    # Lista de tarefas
│   │   │   ├── ErrorMessage.jsx # Mensagens de erro
│   │   │   └── index.js        # Exportações
│   │   ├── services/
│   │   │   └── taskService.js  # Comunicação com API
│   │   ├── hooks/
│   │   │   └── useTasks.js     # Hook personalizado
│   │   ├── App.jsx             # Componente principal
│   │   ├── main.jsx            # Ponto de entrada
│   │   └── index.css           # Estilos globais
│   ├── package.json
│   ├── vite.config.js
│   ├── tailwind.config.js
│   └── postcss.config.js
│
└── README.md                   # Este ficheiro
```

---

## 🚀 Funcionalidades

- ✅ **Adicionar tarefas** - Cria novas tarefas com título
- ✅ **Listar tarefas** - Visualiza todas as tarefas ordenadas
- ✅ **Marcar como concluída** - Toggle entre concluída/pendente
- ✅ **Remover tarefas** - Elimina tarefas permanentemente
- ✅ **Interface responsiva** - Funciona em desktop e mobile
- ✅ **Feedback visual** - Loading states e mensagens de erro

---

## 🛠️ Pré-requisitos

Antes de começar, certifica-te que tens instalado:

- **Node.js** (versão 18 ou superior) - [Download](https://nodejs.org/)
- **MongoDB** (local ou Atlas) - [Download](https://www.mongodb.com/try/download/community)
- **Git** (opcional) - [Download](https://git-scm.com/)

### Verificar instalações

```bash
node --version    # Deve mostrar v18.x.x ou superior
npm --version     # Deve mostrar 9.x.x ou superior
mongod --version  # Se tiver MongoDB local
```

---

## ⚙️ Instalação e Configuração

### 1️⃣ Clonar ou Aceder ao Projeto

```bash
cd Desafio_ItsPossibleTech/todo-app
```

### 2️⃣ Configurar o Backend

```bash
# Aceder à pasta do backend
cd backend

# Instalar dependências
npm install

# Configurar variáveis de ambiente
# O ficheiro .env já existe com configurações padrão
# Edita se necessário (especialmente a URI do MongoDB)
```

**Configurar MongoDB:**

- **Opção A - MongoDB Local:**
  1. Inicia o MongoDB: `mongod`
  2. A URI padrão é: `mongodb://localhost:27017/todo-app`

- **Opção B - MongoDB Atlas (Cloud):**
  1. Cria uma conta em [MongoDB Atlas](https://www.mongodb.com/cloud/atlas)
  2. Cria um cluster gratuito
  3. Obtém a connection string
  4. Atualiza o `.env`:
     ```
     MONGODB_URI=mongodb+srv://<user>:<password>@cluster.mongodb.net/todo-app
     ```

### 3️⃣ Configurar o Frontend

```bash
# Voltar à raiz e aceder ao frontend
cd ../frontend

# Instalar dependências
npm install
```

---

## 🚀 Executar a Aplicação

### ✅ Script rápido (Windows)

Se estás no Windows, podes iniciar **backend + frontend** com um único comando.

Opção A (se já estás dentro de `todo-app/`):

```powershell
PowerShell -ExecutionPolicy Bypass -File .\run.ps1
```

Opção B (se estás na pasta acima, por exemplo `Desafio_ItsPossibleTech/`):

```powershell
PowerShell -ExecutionPolicy Bypass -File .\todo-app\run.ps1
```

Notas:
- Se não tiveres MongoDB local instalado, atualiza `MONGODB_URI` em `backend/.env` para MongoDB Atlas.
- Se estás a usar MongoDB **local** (URI tipo `mongodb://localhost:27017/...`) e o MongoDB não estiver a correr, inicia-o com:
  ```powershell
  PowerShell -ExecutionPolicy Bypass -File .\start-mongodb.ps1
  ```
- O `run.ps1` abre duas janelas do PowerShell (uma para backend e outra para frontend).
- Opções úteis do `run.ps1`: `-BackendOnly`, `-FrontendOnly`, `-SkipInstall`, `-Force`.

Notas sobre a API no frontend:
- Em desenvolvimento, o frontend usa o proxy do Vite para `/api` (ver `frontend/vite.config.js`).
- Se precisares de apontar para outra API (ex.: deploy), cria `frontend/.env` baseado em `frontend/.env.example` e define `VITE_API_URL`.
- Para correr só uma parte:
  - Backend: `PowerShell -ExecutionPolicy Bypass -File .\run.ps1 -BackendOnly`
  - Frontend: `PowerShell -ExecutionPolicy Bypass -File .\run.ps1 -FrontendOnly`

### Iniciar o Backend

```bash
# Na pasta backend
cd backend

# Modo desenvolvimento (com auto-reload)
npm run dev

# Ou modo produção
npm start
```

O servidor inicia em: `http://localhost:5000`

### Iniciar o Frontend

```bash
# Na pasta frontend (noutra janela de terminal)
cd frontend

# Modo desenvolvimento
npm run dev
```

A aplicação abre em: `http://localhost:5173`

---

## 📡 API Endpoints

| Método | Endpoint | Descrição |
|--------|----------|-----------|
| GET | `/api/tasks` | Lista todas as tarefas |
| POST | `/api/tasks` | Cria uma nova tarefa |
| PATCH | `/api/tasks/:id` | Atualiza uma tarefa |
| DELETE | `/api/tasks/:id` | Elimina uma tarefa |

### Exemplos de Uso (cURL)

```bash
# Listar todas as tarefas
curl http://localhost:5000/api/tasks

# Criar uma tarefa
curl -X POST http://localhost:5000/api/tasks \
  -H "Content-Type: application/json" \
  -d '{"title": "Minha primeira tarefa"}'

# Marcar como concluída
curl -X PATCH http://localhost:5000/api/tasks/ID_DA_TAREFA \
  -H "Content-Type: application/json" \
  -d '{"completed": true}'

# Eliminar uma tarefa
curl -X DELETE http://localhost:5000/api/tasks/ID_DA_TAREFA
```

---

## 🏗️ Arquitetura

### Backend (Node.js + Express)

```
📦 Fluxo de dados:
Request → Routes → Controller → Model → MongoDB
                                   ↓
Response ← Controller ← Model ← MongoDB
```

**Padrão MVC:**
- **Model (Task.js):** Define a estrutura dos dados
- **Controller (taskController.js):** Contém a lógica de negócio
- **Routes (taskRoutes.js):** Define os endpoints da API

### Frontend (React)

```
📦 Componentes:
App
├── Header            (apresentação)
├── TaskForm          (input + submit)
├── ErrorMessage      (feedback de erros)
└── TaskList          (lista de tarefas)
    └── TaskItem      (item individual)

📦 Hooks:
useTasks             (gestão de estado e API calls)

📦 Services:
taskService          (comunicação com backend)
```

---

## 🎨 Tecnologias Utilizadas

### Backend
- **Node.js** - Runtime JavaScript
- **Express.js** - Framework web
- **MongoDB** - Base de dados NoSQL
- **Mongoose** - ODM para MongoDB
- **CORS** - Cross-Origin Resource Sharing
- **dotenv** - Gestão de variáveis de ambiente

### Frontend
- **React 18** - Biblioteca UI
- **Vite** - Build tool e dev server
- **Tailwind CSS** - Framework CSS
- **Axios** - Cliente HTTP
- **React Icons** - Ícones

---

## 📚 Conceitos Demonstrados

### Backend
- ✅ API RESTful
- ✅ Padrão MVC
- ✅ Mongoose Schemas e Validações
- ✅ Tratamento de Erros
- ✅ Middleware Express
- ✅ Variáveis de Ambiente

### Frontend
- ✅ Componentes Funcionais
- ✅ React Hooks (useState, useEffect, useCallback)
- ✅ Custom Hooks
- ✅ Formulários Controlados
- ✅ Composição de Componentes
- ✅ Comunicação com API
- ✅ Estados de Loading e Erro

---

## 🔧 Scripts Disponíveis

### Backend

```bash
npm start      # Inicia em produção
npm run dev    # Inicia com nodemon (auto-reload)
```

### Frontend

```bash
npm run dev    # Servidor de desenvolvimento
npm run build  # Build para produção
npm run preview # Pré-visualizar build
npm run lint   # Verificar código
```

---

## 🐛 Resolução de Problemas

### Erro de conexão ao MongoDB

```
❌ Erro ao conectar ao MongoDB
```

**Solução:**
1. Verifica se o MongoDB está a correr: `mongod`
2. Verifica a URI no ficheiro `.env`
3. Se usas Atlas, verifica se o IP está na whitelist

### Erro de CORS

```
Access to fetch blocked by CORS policy
```

**Solução:**
1. Verifica se o backend está a correr
2. Verifica a URL no `taskService.js`
3. Reinicia ambos os servidores

### Porta já em uso

```
Error: listen EADDRINUSE :::5000
```

**Solução:**
1. Muda a porta no `.env` do backend
2. Ou fecha o processo que usa a porta

---

## 🎯 Melhorias Futuras (Extras)

- [ ] Autenticação com JWT
- [ ] Pesquisa de tarefas
- [ ] Reordenar tarefas
- [ ] Categorias/Tags
- [ ] Data de vencimento
- [ ] Notificações
- [ ] Testes unitários e de integração
- [ ] Docker e Docker Compose

