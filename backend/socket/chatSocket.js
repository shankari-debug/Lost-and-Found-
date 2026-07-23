const Chat = require('../models/Chat');

module.exports = function(io) {
  io.on('connection', (socket) => {
    console.log('A user connected:', socket.id);

    // Join a specific chat room
    socket.on('joinRoom', ({ chatId }) => {
      socket.join(chatId);
      console.log(`User joined room: ${chatId}`);
    });

    // Handle new message
    socket.on('chatMessage', async ({ chatId, senderId, text }) => {
      try {
        const chat = await Chat.findById(chatId);
        if (chat) {
          const newMessage = { sender: senderId, text };
          chat.messages.push(newMessage);
          chat.updatedAt = Date.now();
          await chat.save();

          // Populate sender info before emitting
          const populatedChat = await Chat.findById(chatId).populate({
              path: 'messages.sender',
              select: 'fullName'
          });
          const lastMessage = populatedChat.messages[populatedChat.messages.length - 1];

          io.to(chatId).emit('message', lastMessage);
        }
      } catch (err) {
        console.error('Socket message error:', err);
      }
    });

    socket.on('disconnect', () => {
      console.log('User disconnected:', socket.id);
    });
  });
};
