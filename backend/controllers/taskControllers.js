const { PrismaClient } = require('@prisma/client');
const prisma = new PrismaClient();

const getTasks = async (req, res) => {
    try {
        const tasks = await prisma.task.findMany({
            orderBy: { createdAt: 'asc' } // Mengurutkan tugas lama ke baru
        });
        res.json(tasks);
    } catch (error) {
        res.status(500).json({ error: "Gagal mengambil data dari database" });
    }
};

const createTask = async (req, res) => {
    try {
        const newTask = await prisma.task.create({
            data: { title: req.body.title }
        });
        res.status(201).json(newTask);
    } catch (error) {
        res.status(500).json({ error: "Gagal menambahkan tugas" });
    }
};

const updateTask = async (req, res) => {
    try {
        const taskId = parseInt(req.params.id);
        const updatedTask = await prisma.task.update({
            where: { id: taskId },
            data: { title: req.body.title }
        });
        res.json(updatedTask);
    } catch (error) {
        res.status(404).send('Tugas tidak ditemukan');
    }
};

const deleteTask = async (req, res) => {
    try {
        const taskId = parseInt(req.params.id);
        await prisma.task.delete({
            where: { id: taskId }
        });
        res.status(204).send();
    } catch (error) {
        res.status(404).send('Tugas tidak ditemukan');
    }
};

module.exports = { getTasks, createTask, updateTask, deleteTask };