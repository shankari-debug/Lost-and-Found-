const Chat = require('../models/Chat');

exports.getChats = async (req, res) => {
  try {
    const chats = await Chat.find({ participants: req.user.id })
      .populate('participants', 'fullName profilePhoto')
      .populate('listing', 'title image status')
      .sort({ updatedAt: -1 });
    res.json(chats);
  } catch (err) {
    console.error(err.message);
    res.status(500).send('Server Error');
  }
};

exports.getChat = async (req, res) => {
    try {
        const chat = await Chat.findById(req.params.id)
            .populate('participants', 'fullName profilePhoto')
            .populate('listing', 'title');
        
        if(!chat) return res.status(404).json({msg: "Chat not found"});

        // Verify user is part of chat
        if(!chat.participants.some(p => p._id.toString() === req.user.id)) {
            return res.status(401).json({msg: "Not authorized"});
        }
        
        res.json(chat);
    } catch (err) {
        console.error(err.message);
        res.status(500).send('Server Error');
    }
}

exports.initiateChat = async (req, res) => {
    try {
        const { listingId, otherUserId } = req.body;
        // Check if chat already exists
        let chat = await Chat.findOne({
            listing: listingId,
            participants: { $all: [req.user.id, otherUserId] }
        });

        if(!chat) {
            chat = new Chat({
                participants: [req.user.id, otherUserId],
                listing: listingId,
                messages: []
            });
            await chat.save();
        }
        res.json(chat);

    } catch (err) {
        console.error(err.message);
        res.status(500).send('Server Error');
    }
}
