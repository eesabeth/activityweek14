const express = require('express');
const path = require('path');
const taskRoutes = require('./routes/taskRoutes.js');

const app = express();
const PORT = 3000;

app.use(express.json());
app.use(express.static(path.join(__dirname, 'front')));

// Routes untuk endpoint /api/tasks
app.use('/api/tasks', taskRoutes);

app.get('/', (req, res) => {
    res.sendFile(path.join(__dirname, 'front', 'activity7.html'));
});

app.listen(PORT, () => {
    console.log(`Server berjalan di http://localhost:${PORT}`);
});