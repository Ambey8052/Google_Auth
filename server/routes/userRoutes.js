import express from 'express';
import { addUser, getUser, getUserById, googleAuth } from '../controllers/userController.js';

const router = express.Router();

router.get('/', getUser);
router.get('/google', googleAuth);
router.post('/add', addUser);
router.get('/:id', getUserById);


export default router;