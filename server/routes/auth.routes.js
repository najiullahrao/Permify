import express from 'express';
import { signup, login, protectedRoute, deleteUser, updateUserRole } from '../controllers/auth.controller.js';
import { verifyToken, requireAdmin } from '../middleware/auth.middleware.js';
import { users } from '../utils/users.js';

const router = express.Router();

router.post('/signup', signup);
router.post('/login', login);
router.get('/protected', verifyToken, protectedRoute);
router.get('/admin', verifyToken, requireAdmin);
router.get('/users', (req, res) => {
    res.json(users);
  });
router.delete('/users/:id', verifyToken, requireAdmin, deleteUser);
router.patch('/users/:id', verifyToken, requireAdmin, updateUserRole);

export default router;
