import { readStore, writeStore, nextId } from '../lib/store.js';

export async function listChats(req, res) {
  try {
    const store = await readStore();
    return res.json({ chats: store.messaging.chats });
  } catch (error) {
    return res.status(500).json({ message: error.message || 'Failed to fetch chats' });
  }
}

export async function getMessages(req, res) {
  try {
    const store = await readStore();
    const { chatId } = req.params;
    return res.json({ messages: store.messaging.messagesByChat[chatId] || [] });
  } catch (error) {
    return res.status(500).json({ message: error.message || 'Failed to fetch messages' });
  }
}

export async function sendMessage(req, res) {
  try {
    const store = await readStore();
    const { chatId } = req.params;
    const { text } = req.body;

    if (!text || !String(text).trim()) {
      return res.status(400).json({ message: 'Message text is required' });
    }

    const list = store.messaging.messagesByChat[chatId] || [];
    const message = {
      id: nextId('m', list),
      sender: 'me',
      text: String(text).trim(),
      time: 'Now',
    };

    list.push(message);
    store.messaging.messagesByChat[chatId] = list;

    const chat = store.messaging.chats.find((c) => c.id === chatId);
    if (chat) {
      chat.lastMsg = message.text;
      chat.time = 'Now';
    }

    await writeStore(store);
    return res.status(201).json(message);
  } catch (error) {
    return res.status(500).json({ message: error.message || 'Failed to send message' });
  }
}
