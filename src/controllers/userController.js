import { User } from '../models/User.js';
import * as DataService from '../data/data.js';

export function getAllUsers(req, res) {
    try {
        const users = DataService.getAllUsers();
        res.status(200).json(users);
    } catch (error) {
        res.status(500).json({ message: 'Erro ao buscar usuários', error: error.message });
    }
}

export function getUserById(req, res) {
    try {
        const { id } = req.params;
        const userId = parseInt(id);
        const user = DataService.getUserById(userId);

        if (!user) {
            return res.status(404).json({ message: 'Usuário não encontrado' });
        }

        res.status(200).json(user);
    } catch (error) {
        res.status(500).json({ message: 'Erro ao buscar usuário', error: error.message });
    }
}

export function createUser(req, res) {
    try {
        const { name, email, password } = req.body;

        if (!name || !email || !password) {
            return res.status(400).json({ message: 'Nome, e-mail e senha são obrigatórios' });
        }

        const user = new User(null, name, email, password);
        const validation = user.isValid();

        if (!validation.valid) {
            return res.status(400).json({ message: validation.message });
        }

        const result = DataService.createUser({ name, email, password });

        if (!result.success) {
            return res.status(409).json({ message: result.message });
        }

        res.status(201).json({
            message: 'Usuário criado com sucesso',
            user: result.user
        });
    } catch (error) {
        res.status(500).json({ message: 'Erro ao criar usuário', error: error.message });
    }
}

export function updateUser(req, res) {
    try {
        const { id } = req.params;
        const userId = parseInt(id);
        const { name, email, password } = req.body;

        const result = DataService.updateUser(userId, { name, email, password });

        if (!result.success) {
            return res.status(404).json({ message: result.message });
        }

        res.status(200).json({
            message: 'Usuário atualizado com sucesso',
            user: result.user
        });
    } catch (error) {
        res.status(500).json({ message: 'Erro ao atualizar usuário', error: error.message });
    }
}

export function deleteUser(req, res) {
    try {
        const { id } = req.params;
        const userId = parseInt(id);

        const result = DataService.deleteUser(userId);

        if (!result.success) {
            return res.status(404).json({ message: result.message });
        }

        res.status(200).json({ message: 'Usuário deletado com sucesso' });
    } catch (error) {
        res.status(500).json({ message: 'Erro ao deletar usuário', error: error.message });
    }
}
