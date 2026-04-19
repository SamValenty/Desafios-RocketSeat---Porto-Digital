# Desafios-RocketSeat---Porto-Digital
API REST em Node.js para gerenciamento de tarefas com CRUD completo e importação em massa via CSV<br>

# 🚀 API de Tarefas (Node.js) <br>

API REST para gerenciamento de tarefas com CRUD completo e importação via CSV. <br><br>

## 📌 Funcionalidades <br>

* Criar tarefa <br>
* Listar tarefas (com filtro) <br>
* Atualizar tarefa <br>
* Deletar tarefa <br>
* Marcar como concluída <br>
* Importar tarefas via CSV <br><br>

## 🛠️ Tecnologias <br>

* Node.js <br>
* Express <br>
* csv-parse <br><br>

## ▶️ Como rodar <br>

npm install <br>
npm run dev <br><br>

Acesse: <br>
http://localhost:3333 <br><br>

## 📡 Rotas <br>

POST /tasks <br>
GET /tasks <br>
PUT /tasks/:id <br>
DELETE /tasks/:id <br>
PATCH /tasks/:id/complete <br>
POST /tasks/import <br><br>

## 📂 Importação CSV <br>

Crie um arquivo `tasks.csv` na raiz: <br><br>

title,description <br>
Estudar Node,Aprender API <br><br>

Depois faça: <br>
POST /tasks/import <br><br>

## ⚠️ Observação <br>

Os dados são armazenados em memória. <br>
