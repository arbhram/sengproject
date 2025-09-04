import React, { useState } from 'react';
import { X, Send, Bot } from 'lucide-react';

const ChatBot = ({ onClose }) => {
  const [messages, setMessages] = useState([
    { id: 1, text: "Hello! I'm your AI health assistant. How can I help you today?", sender: 'bot' }
  ]);
  const [input, setInput] = useState('');

  const quickResponses = {
    'hello': "Hello! I'm here to help with your health queries. What would you like to know?",
    'appointment': "To book an appointment, please close this chat and click the 'Book Appointment' button on your dashboard.",
    'symptoms': "Please describe your symptoms in detail. For serious concerns, please contact emergency services or visit the ER immediately.",
    'medication': "For medication queries, please consult with your doctor. I can provide general information but cannot give medical advice.",
    'emergency': "For medical emergencies, please call 000 immediately or visit the nearest emergency room."
  };

  const handleSend = () => {
    if (!input.trim()) return;

    const userMessage = { id: Date.now(), text: input, sender: 'user' };
    setMessages(prev => [...prev, userMessage]);

    // Simple bot response logic
    setTimeout(() => {
      const lowerInput = input.toLowerCase();
      let botResponse = "I understand your concern. For specific medical advice, please consult with your doctor through the appointment system.";
      
      for (const [key, value] of Object.entries(quickResponses)) {
        if (lowerInput.includes(key)) {
          botResponse = value;
          break;
        }
      }

      const botMessage = { id: Date.now() + 1, text: botResponse, sender: 'bot' };
      setMessages(prev => [...prev, botMessage]);
    }, 1000);

    setInput('');
  };

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
      <div className="bg-white rounded-2xl w-full max-w-md h-[500px] flex flex-col">
        <div className="flex justify-between items-center p-4 border-b border-gray-200">
          <div className="flex items-center space-x-2">
            <Bot className="h-6 w-6 text-green-600" />
            <h3 className="text-lg font-semibold text-gray-800">Health Assistant</h3>
          </div>
          <button onClick={onClose} className="text-gray-500 hover:text-gray-700">
            <X className="h-6 w-6" />
          </button>
        </div>

        <div className="flex-1 overflow-y-auto p-4 space-y-4">
          {messages.map(message => (
            <div key={message.id} className={`flex ${message.sender === 'user' ? 'justify-end' : 'justify-start'}`}>
              <div className={`max-w-xs px-4 py-2 rounded-lg ${
                message.sender === 'user' 
                  ? 'bg-blue-600 text-white' 
                  : 'bg-gray-100 text-gray-800'
              }`}>
                {message.text}
              </div>
            </div>
          ))}
        </div>

        <div className="p-4 border-t border-gray-200">
          <div className="flex space-x-2">
            <input
              type="text"
              value={input}
              onChange={(e) => setInput(e.target.value)}
              onKeyPress={(e) => e.key === 'Enter' && handleSend()}
              placeholder="Ask about your health..."
              className="flex-1 px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-green-500 focus:border-transparent"
            />
            <button
              onClick={handleSend}
              className="bg-green-600 text-white p-2 rounded-lg hover:bg-green-700 transition duration-200"
            >
              <Send className="h-5 w-5" />
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ChatBot;