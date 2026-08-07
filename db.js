// Simple in-memory data store (stands in for a real database)

let tasks = [
  { id: 1, title: 'Set up repo', done: true, priority: 'high', ownerId: 1 },
  { id: 2, title: 'Write tests', done: false, priority: 'medium', ownerId: 1 },
];
let nextId = 3;

function getAllTasks() {
  return tasks;
}

function getTaskById(id) {
  return tasks.find((t) => t.id === id);
}

function addTask(task) {
  const newTask = { id: nextId++, done: false, ...task };
  tasks.push(newTask);
  return newTask;
}

function deleteTask(id) {
  const index = tasks.findIndex((t) => t.id === id);
  if (index === -1) return false;
  tasks.splice(index, 1);
  return true;
}

module.exports = { getAllTasks, getTaskById, addTask, deleteTask };
