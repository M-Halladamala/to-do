import express from 'express';
import pool from '../config/database.js';
import { verifyToken } from '../middleware/auth.js';

const router = express.Router();

// Get all todos for authenticated user
router.get('/', verifyToken, async (req, res) => {
    try {
        const userId = req.user.userId;
        const [todos] = await pool.query(
            'SELECT id, text, completed, created_at FROM todos WHERE user_id = ? ORDER BY created_at DESC',
            [userId]
        );
        res.status(200).json(todos);
    } catch (error) {
        console.error('Get todos error:', error);
        res.status(500).json({ error: 'Failed to fetch todos' });
    }
});

// Create a new todo
router.post('/', verifyToken, async (req, res) => {
    try {
        const userId = req.user.userId;
        const { text } = req.body;

        if (!text) {
            return res.status(400).json({ error: 'Todo text is required' });
        }

        const [result] = await pool.query(
            'INSERT INTO todos (user_id, text, completed) VALUES (?, ?, ?)',
            [userId, text, false]
        );

        res.status(201).json({
            id: result.insertId,
            text,
            completed: false,
            created_at: new Date()
        });
    } catch (error) {
        console.error('Create todo error:', error);
        res.status(500).json({ error: 'Failed to create todo' });
    }
});

// Update todo (toggle completed or edit text)
router.put('/:id', verifyToken, async (req, res) => {
    try {
        const userId = req.user.userId;
        const todoId = req.params.id;
        const { text, completed } = req.body;

        // Verify ownership
        const [todos] = await pool.query(
            'SELECT id FROM todos WHERE id = ? AND user_id = ?',
            [todoId, userId]
        );

        if (todos.length === 0) {
            return res.status(404).json({ error: 'Todo not found' });
        }

        let query = 'UPDATE todos SET ';
        let params = [];

        if (text !== undefined) {
            query += 'text = ?';
            params.push(text);
        }

        if (completed !== undefined) {
            if (text !== undefined) query += ', ';
            query += 'completed = ?';
            params.push(completed);
        }

        query += ' WHERE id = ? AND user_id = ?';
        params.push(todoId, userId);

        await pool.query(query, params);

        res.status(200).json({
            message: 'Todo updated successfully'
        });
    } catch (error) {
        console.error('Update todo error:', error);
        res.status(500).json({ error: 'Failed to update todo' });
    }
});

// Delete todo
router.delete('/:id', verifyToken, async (req, res) => {
    try {
        const userId = req.user.userId;
        const todoId = req.params.id;

        // Verify ownership
        const [todos] = await pool.query(
            'SELECT id FROM todos WHERE id = ? AND user_id = ?',
            [todoId, userId]
        );

        if (todos.length === 0) {
            return res.status(404).json({ error: 'Todo not found' });
        }

        await pool.query('DELETE FROM todos WHERE id = ? AND user_id = ?', [todoId, userId]);

        res.status(200).json({ message: 'Todo deleted successfully' });
    } catch (error) {
        console.error('Delete todo error:', error);
        res.status(500).json({ error: 'Failed to delete todo' });
    }
});

// Clear completed todos
router.delete('/completed/clear', verifyToken, async (req, res) => {
    try {
        const userId = req.user.userId;

        await pool.query('DELETE FROM todos WHERE user_id = ? AND completed = ?', [userId, true]);

        res.status(200).json({ message: 'Completed todos cleared' });
    } catch (error) {
        console.error('Clear completed error:', error);
        res.status(500).json({ error: 'Failed to clear completed todos' });
    }
});

export default router;
