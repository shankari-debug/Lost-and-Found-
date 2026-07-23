const express = require('express');
const router = express.Router();
const chatController = require('../controllers/chatController');
const auth = require('../middleware/auth');

router.get('/', auth, chatController.getChats);
router.get('/:id', auth, chatController.getChat);
router.post('/initiate', auth, chatController.initiateChat);

module.exports = router;
