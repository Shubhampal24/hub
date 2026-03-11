import React, { useEffect, useState } from 'react';
import { Button, Card, Avatar, Input } from './components/UI';
import { apiGet, apiPost } from './api';

export const Messaging = ({ onNavigate }: { onNavigate: (page: string) => void }) => {
  const [chats, setChats] = useState<any[]>([]);
  const [selectedChat, setSelectedChat] = useState<string | null>(null);
  const [messages, setMessages] = useState<any[]>([]);
  const [message, setMessage] = useState('');

  useEffect(() => {
    apiGet('/api/messaging/chats').then((data) => {
      const list = data.chats || [];
      setChats(list);
      if (list[0]) {
        setSelectedChat(list[0].id);
      }
    }).catch(() => undefined);
  }, []);

  useEffect(() => {
    if (!selectedChat) return;
    apiGet(`/api/messaging/chats/${selectedChat}/messages`).then((data) => {
      setMessages(data.messages || []);
    }).catch(() => setMessages([]));
  }, [selectedChat]);

  const handleSend = async () => {
    if (!selectedChat || !message.trim()) return;
    await apiPost(`/api/messaging/chats/${selectedChat}/messages`, { text: message });
    setMessage('');
    const data = await apiGet(`/api/messaging/chats/${selectedChat}/messages`);
    setMessages(data.messages || []);
  };

  return (
    <div className="max-w-6xl mx-auto px-4 pt-24 pb-12 grid md:grid-cols-3 gap-4">
      <Card className="p-4 md:col-span-1">
        <h2 className="font-bold mb-3">Chats</h2>
        {chats.map((chat) => (
          <button
            key={chat.id}
            onClick={() => setSelectedChat(chat.id)}
            className={`w-full text-left p-2 rounded-lg mb-2 ${selectedChat === chat.id ? 'bg-muted' : ''}`}
          >
            <div className="flex items-center gap-2">
              <Avatar src={chat.avatar} fallback="C" size="sm" />
              <div>
                <div className="text-sm font-medium">{chat.name}</div>
                <div className="text-xs text-muted-foreground truncate">{chat.lastMsg}</div>
              </div>
            </div>
          </button>
        ))}
      </Card>

      <Card className="p-4 md:col-span-2">
        <div className="flex items-center justify-between mb-3">
          <h2 className="font-bold">Conversation</h2>
          <Button size="sm" variant="outline" onClick={() => onNavigate('org-profile')}>View Profile</Button>
        </div>

        <div className="space-y-2 min-h-72 mb-4">
          {messages.map((msg) => (
            <div key={msg.id} className={`p-2 rounded-lg max-w-[80%] ${msg.sender === 'me' ? 'bg-primary text-black ml-auto' : 'bg-muted'}`}>
              <div className="text-sm">{msg.text}</div>
              <div className="text-[10px] opacity-70 mt-1">{msg.time}</div>
            </div>
          ))}
        </div>

        <div className="flex gap-2">
          <Input value={message} onChange={(e) => setMessage(e.target.value)} placeholder="Write a message" />
          <Button onClick={handleSend} disabled={!message.trim()}>Send</Button>
        </div>
      </Card>
    </div>
  );
};

