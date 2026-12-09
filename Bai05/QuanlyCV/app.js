
const express = require('express');
const { connectDB } = require('./config/db');
const taskRoutes = require('./routes/taskRoutes');

const app = express();
const PORT = process.env.PORT || 3000;

app.use(express.json());

// Routes quan ly cong viec
app.use('/api/tasks', taskRoutes);

// Trang kiem tra API
app.get('/', (req, res) => {
    res.send('Task Management API is running!');
});

// Khoi dong server sau khi ket noi MongoDB
const startServer = async () => {
    await connectDB();

    app.listen(PORT, () => {
        console.log(`Server is running on port ${PORT}`);
    });
};

startServer();
