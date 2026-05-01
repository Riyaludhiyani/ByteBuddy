import User from '../models/User.js';
import Groq from 'groq-sdk';

export const getChats = async (req, res) => {
  try {
    const user = await User.findById(req.userId);
    res.json({ chats: user.chats });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

export const createNewChat = async (req, res) => {
  try {
    const user = await User.findById(req.userId);
    const newChat = {
      title: 'New Chat',
      messages: []
    };
    user.chats.push(newChat);
    await user.save();
    res.status(201).json({ chat: user.chats[user.chats.length - 1] });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

export const deleteChat = async (req, res) => {
  try {
    const { chatId } = req.params;
    const user = await User.findById(req.userId);
    user.chats = user.chats.filter(chat => chat._id.toString() !== chatId);
    await user.save();
    res.json({ message: 'Chat deleted' });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

export const sendMessage = async (req, res) => {
  try {
    const { message, chatId } = req.body;
    console.log("📨 Message received:", message, "for chat:", chatId);
    
    const user = await User.findById(req.userId);
    
    const chatIndex = user.chats.findIndex(chat => chat._id.toString() === chatId);
    if (chatIndex === -1) {
      return res.status(404).json({ error: 'Chat not found' });
    }

    // Add user message
    user.chats[chatIndex].messages.push({
      role: 'user',
      content: message
    });

    // Update title if it's the first message
    if (user.chats[chatIndex].messages.length === 1) {
      user.chats[chatIndex].title = message.substring(0, 50) + (message.length > 50 ? '...' : '');
    }

    // Set headers for streaming
    res.setHeader('Content-Type', 'text/event-stream');
    res.setHeader('Cache-Control', 'no-cache');
    res.setHeader('Connection', 'keep-alive');
    res.setHeader('Access-Control-Allow-Origin', '*');

    try {
      // Initialize Groq here after .env is loaded
      const groq = new Groq({
        apiKey: process.env.GROQ_API_KEY
      });

      console.log("🤖 Calling Groq API...");

      const stream = await groq.chat.completions.create({
        model: 'llama-3.1-8b-instant',
        messages: [
          {
            role: 'system',
            content: 'You are ByteBuddy, a helpful, friendly AI assistant.'
          },
          ...user.chats[chatIndex].messages.map(msg => ({
            role: msg.role === 'bot' ? 'assistant' : msg.role,
            content: msg.content
          }))
        ],
        stream: true,
        max_tokens: 1024
      });

      let fullResponse = '';
      let tokenCount = 0;

      for await (const chunk of stream) {
        const content = chunk.choices[0]?.delta?.content || '';
        if (content) {
          fullResponse += content;
          tokenCount++;
          res.write(`data: ${JSON.stringify({ token: content })}\n\n`);
        }
      }

      console.log(`✅ Stream complete! Tokens: ${tokenCount}, Content length: ${fullResponse.length}`);

      // Add bot response to database
      user.chats[chatIndex].messages.push({
        role: 'bot',
        content: fullResponse
      });
      user.chats[chatIndex].updatedAt = new Date();
      await user.save();

      res.write(`data: ${JSON.stringify({ done: true })}\n\n`);
      res.end();
    } catch (streamError) {
      console.error('❌ Stream error:', streamError);
      res.write(`data: ${JSON.stringify({ error: 'Failed to get response', details: streamError.message })}\n\n`);
      res.end();
    }
  } catch (error) {
    console.error('❌ Chat error:', error);
    res.status(500).json({ error: error.message });
  }
};
