import express from 'express';
const router = express.Router();
import handleChatMessage from './ChatBotController.js';

router.post('/', handleChatMessage);

export default router;