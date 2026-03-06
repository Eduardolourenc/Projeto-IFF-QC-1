import express from 'express';
import cors from 'cors';
import path from 'path';
import { fileURLToPath } from 'url';
import * as userController from './src/controllers/userController.js';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const app = express();
const HOST = 'localhost';
const PORT = 3000;

app.use(cors());
app.use(express.json());
app.use(express.static(path.join(__dirname, 'public')));

app.get('/', (req, res) => {
    res.sendFile(path.join(__dirname, 'public', 'index.html'));
});

app.get('/health', (req, res) => {
    res.status(200).json({ message: 'Hello World! API is running' });
});

app.get('/api/users', userController.getAllUsers);
app.get('/api/users/:id', userController.getUserById);
app.post('/api/users', userController.createUser);
app.put('/api/users/:id', userController.updateUser);
app.delete('/api/users/:id', userController.deleteUser);

app.listen(PORT, HOST, () => {
    console.log(`
╔════════════════════════════════════════════════╗
║   🚀 Servidor iniciado com sucesso!            ║
║   📍 URL: http://${HOST}:${PORT}                      ║
║   🔌 API: http://${HOST}:${PORT}/api/users        ║
║   🧪 Teste: http://${HOST}:${PORT}/health         ║
║                                                ║
║   Pressione Ctrl+C para parar o servidor      ║
╚════════════════════════════════════════════════╝
    `);
});
