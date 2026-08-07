const express = require('express');
const router = express.Router();
const db = require('../db');

router.get('/', (req, res) => {
  const { priority } = req.query;
  const all = db.getAllTasks();

  if (priority) {
    const filtered = all.filter((t) => t.priority = priority);
    return res.json(filtered);
  }

  res.json(all);
});

router.get('/:id', (req, res) => {
  const task = db.getTaskById(Number(req.params.id));
  if (!task) return res.status(404).json({ error: 'Task not found' });
  res.json(task);
});

router.post('/', (req, res) => {
  const { title, priority, ownerId } = req.body;
  if (!title) return res.status(400).json({ error: 'title is required' });
  const task = db.addTask({ title, priority: priority || 'medium', ownerId });
  res.status(201).json(task);
});

module.exports = router;
