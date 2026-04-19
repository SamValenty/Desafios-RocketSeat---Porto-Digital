import { database } from '../database.js';
import fs from 'fs';
import { parse } from 'csv-parse';
import crypto from 'crypto';

export function createTask(req, res) {
  const { title, description } = req.body;

  if (!title) {
    return res.status(400).json({ error: 'Title is required' });
  }

  const task = {
    id: crypto.randomUUID(),
    title,
    description: description || '',
    completed: false,
    created_at: new Date(),
    updated_at: new Date()
  };

  database.push(task);

  return res.status(201).json(task);
}

export function getTasks(req, res) {
  const { search } = req.query;

  let tasks = database;

  if (search) {
    tasks = tasks.filter(task =>
      task.title.toLowerCase().includes(search.toLowerCase()) ||
      task.description.toLowerCase().includes(search.toLowerCase())
    );
  }

  return res.json(tasks);
}

export function updateTask(req, res) {
  const { id } = req.params;
  const { title, description } = req.body;

  const task = database.find(t => t.id === id);

  if (!task) {
    return res.status(404).json({ error: 'Task not found' });
  }

  if (title) task.title = title;
  if (description) task.description = description;

  task.updated_at = new Date();

  return res.json(task);
}

export function deleteTask(req, res) {
  const { id } = req.params;

  const index = database.findIndex(t => t.id === id);

  if (index === -1) {
    return res.status(404).json({ error: 'Task not found' });
  }

  database.splice(index, 1);

  return res.status(204).send();
}

export function completeTask(req, res) {
  const { id } = req.params;

  const task = database.find(t => t.id === id);

  if (!task) {
    return res.status(404).json({ error: 'Task not found' });
  }

  task.completed = true;
  task.updated_at = new Date();

  return res.json(task);
}

export function importTasks(req, res) {
  const tasks = [];

  fs.createReadStream('tasks.csv')
    .pipe(parse({ columns: true, trim: true }))
    .on('data', (row) => {
      tasks.push({
        id: crypto.randomUUID(),
        title: row.title,
        description: row.description,
        completed: false,
        created_at: new Date(),
        updated_at: new Date()
      });
    })
    .on('end', () => {
      database.push(...tasks);
      res.json({ message: 'Importação concluída', total: tasks.length });
    })
    .on('error', (err) => {
      res.status(500).json({ error: err.message });
    });
}