const Message = require("../models/chatbot");

// Admin/Staff gửi tin nhắn cho member
exports.sendMessageToMember = async (req, res) => {
  try {
    const { receiverId, content } = req.body;
    const msg = await Message.create({
      senderId: req.user.id,
      receiverId,
      content
    });
    // thêm phản hồi cho khách
    res.json({
      ...msg.toObject(),
      botReply: "Tin nhắn của bạn đã được gửi tới khách hàng."
    });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

// Admin/Staff lấy tin nhắn từ member
exports.getMessagesForAdmin = async (req, res) => {
  try {
    const msgs = await Message.find({ receiverId: req.user.id })
      .populate("senderId", "username role")
      .sort({ createdAt: 1 });

    res.json(msgs);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};