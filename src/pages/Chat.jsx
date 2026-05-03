import { useState, useRef, useEffect } from 'react';
import { getChatResponse, quickReplies } from '../data/chatResponses';
import './Chat.css';

export default function Chat() {
  const [messages, setMessages] = useState([
    {
      id: 0,
      type: 'bot',
      text: "🙏 **Namaste!** Welcome to the Election Guide Assistant!\n\nI'm here to help you understand everything about Indian elections. Ask me anything, or try one of the quick questions below! 😊",
      time: new Date(),
    },
  ]);
  const [input, setInput] = useState('');
  const [isTyping, setIsTyping] = useState(false);
  const chatEndRef = useRef(null);
  const inputRef = useRef(null);

  useEffect(() => {
    chatEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages, isTyping]);

  const sendMessage = (text) => {
    const userMsg = text || input.trim();
    if (!userMsg) return;

    const userMessage = {
      id: messages.length,
      type: 'user',
      text: userMsg,
      time: new Date(),
    };

    setMessages((prev) => [...prev, userMessage]);
    setInput('');
    setIsTyping(true);

    // Simulate typing delay
    setTimeout(() => {
      const response = getChatResponse(userMsg);
      const botMessage = {
        id: messages.length + 1,
        type: 'bot',
        text: response,
        time: new Date(),
      };
      setMessages((prev) => [...prev, botMessage]);
      setIsTyping(false);
    }, 800 + Math.random() * 600);
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    sendMessage();
  };

  const handleQuickReply = (reply) => {
    sendMessage(reply);
  };

  const formatText = (text) => {
    // Simple markdown-like formatting
    return text
      .split('\n')
      .map((line, i) => {
        // Bold
        line = line.replace(/\*\*(.*?)\*\*/g, '<strong>$1</strong>');
        // Numbered list
        if (/^\d+\.\s/.test(line)) {
          return `<div class="chat-list-item" key="${i}">${line}</div>`;
        }
        // Bullet
        if (/^[-•]\s/.test(line)) {
          return `<div class="chat-list-item bullet" key="${i}">${line}</div>`;
        }
        // Empty line
        if (line.trim() === '') return `<br key="${i}" />`;
        return `<p key="${i}">${line}</p>`;
      })
      .join('');
  };

  return (
    <div className="page chat-page">
      <div className="container">
        <div className="chat-wrapper animate-fade-in-up">
          <div className="chat-header-bar">
            <div className="chat-bot-avatar">🤖</div>
            <div>
              <h2 className="chat-title">Election Assistant</h2>
              <span className="chat-status">
                <span className="status-dot" />
                Online — Ask me anything!
              </span>
            </div>
          </div>

          <div className="chat-messages" id="chat-messages">
            {messages.map((msg) => (
              <div key={msg.id} className={`chat-message ${msg.type}`}>
                {msg.type === 'bot' && <div className="msg-avatar">🤖</div>}
                <div className="msg-bubble">
                  <div
                    className="msg-text"
                    dangerouslySetInnerHTML={{ __html: formatText(msg.text) }}
                  />
                  <span className="msg-time">
                    {msg.time.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
                  </span>
                </div>
              </div>
            ))}

            {isTyping && (
              <div className="chat-message bot">
                <div className="msg-avatar">🤖</div>
                <div className="msg-bubble typing">
                  <div className="typing-dots">
                    <span />
                    <span />
                    <span />
                  </div>
                </div>
              </div>
            )}

            <div ref={chatEndRef} />
          </div>

          <div className="quick-replies">
            {quickReplies.map((reply, i) => (
              <button
                key={i}
                className="quick-reply-btn"
                onClick={() => handleQuickReply(reply)}
                id={`quick-reply-${i}`}
              >
                {reply}
              </button>
            ))}
          </div>

          <form className="chat-input-bar" onSubmit={handleSubmit} id="chat-form">
            <input
              ref={inputRef}
              type="text"
              placeholder="Type your question..."
              value={input}
              onChange={(e) => setInput(e.target.value)}
              id="chat-input"
            />
            <button
              type="submit"
              className="send-btn"
              disabled={!input.trim() || isTyping}
              id="send-btn"
            >
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <line x1="22" y1="2" x2="11" y2="13" />
                <polygon points="22 2 15 22 11 13 2 9 22 2" />
              </svg>
            </button>
          </form>
        </div>
      </div>
    </div>
  );
}
