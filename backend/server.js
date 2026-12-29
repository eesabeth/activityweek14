const express = require('express');
const cors = require('cors');
const taskRoutes = require('./routes/taskRoutes.js');

const app = express();
const PORT = 3000;

app.use(express.json());
app.use(cors({ origin: ['http://localhost:5173', 'http://127.0.0.1:5173'] }));

// Routes untuk endpoint /api/tasks
app.use('/api/tasks', taskRoutes);

app.listen(PORT, () => {
    console.log(`Server berjalan di http://localhost:${PORT}`);
});
