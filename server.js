const express = require('express');
const tasksRouter = require('./routes/tasks');
const rateLimiter = require('./middleware/rateLimiter');

const app = express();
app.use(express.json());
app.use(rateLimiter);
app.use('/tasks', tasksRouter);

app.get('/', (req, res) => res.send('TaskFlow API is running'));

const PORT = process.env.PORT || 3000;
app.listen(PORT, () => console.log(`TaskFlow API listening on port ${PORT}`));

module.exports = app;
