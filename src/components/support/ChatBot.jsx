import React, { useState } from 'react';
import { FiSend,  FiUser } from 'react-icons/fi';
import {FaRobot} from "react-icons/fa"

const ChatBot = () => {
  const [messages, setMessages] = useState([
    {
      id: 1,
      text: "Hello! I'm your health assistant. How can I help you today?",
      sender: 'bot',
      timestamp: new Date()
    }
  ]);
  const [inputMessage, setInputMessage] = useState('');

  const commonResponses = {
    'appointment': "I can help you book an appointment. Please visit the Appointments page or contact our support team.",
    'billing': "For billing inquiries, please create a support ticket and our team will assist you within 24 hours.",
    'prescription': "For prescription-related questions, please contact your doctor directly or book a follow-up appointment.",
    'emergency': "For medical emergencies, please call 000 immediately or visit the nearest emergency room.",
    'default': "I understand your concern. For detailed assistance, please create a support ticket and our team will help you."
  };

  const getResponse = (message) => {
  const lowerMessage = message.toLowerCase();
  
  if (lowerMessage.includes('appointment') || lowerMessage.includes('book')) {
    return "I can help you book an appointment. Visit the Appointments page, or join our waitlist if your preferred slot isn't available.";
  } else if (lowerMessage.includes('checkin') || lowerMessage.includes('check in')) {
    return "You can check in for your appointment using online check-in, biometric scanner, or RFID card. Visit your appointment details to check in.";
  } else if (lowerMessage.includes('waitlist')) {
    return "Our waitlist system automatically notifies you when slots become available. You can join waitlists when booking appointments.";
  } else if (lowerMessage.includes('attendance')) {
    return "Track your attendance rate in your profile. We recommend maintaining at least 70% attendance for optimal care.";
  } else if (lowerMessage.includes('mental health') || lowerMessage.includes('counseling')) {
    return "We offer mental health and career counseling services. Book appointments with our specialized counselors through the Doctors section.";
  } else if (lowerMessage.includes('treatment history')) {
    return "Your complete treatment history is available in your profile. This includes diagnoses, treatments, and follow-up requirements.";
  } else if (lowerMessage.includes('bill') || lowerMessage.includes('payment')) {
    return "For billing inquiries, please create a support ticket and our team will assist you within 24 hours.";
  } else if (lowerMessage.includes('prescription') || lowerMessage.includes('medicine')) {
    return "For prescription-related questions, please contact your doctor directly or book a follow-up appointment.";
  } else if (lowerMessage.includes('emergency') || lowerMessage.includes('urgent')) {
    return "For medical emergencies, please call 000 immediately or visit the nearest emergency room.";
  } else {
    return "I understand your concern. For detailed assistance, please create a support ticket and our team will help you.";
  }
};

  const sendMessage = () => {
    if (!inputMessage.trim()) return;

    const userMessage = {
      id: messages.length + 1,
      text: inputMessage,
      sender: 'user',
      timestamp: new Date()
    };

    setMessages(prev => [...prev, userMessage]);

    // Simulate bot response
    setTimeout(() => {
      const botResponse = {
        id: messages.length + 2,
        text: getResponse(inputMessage),
        sender: 'bot',
        timestamp: new Date()
      };
      setMessages(prev => [...prev, botResponse]);
    }, 1000);

    setInputMessage('');
  };

  return (
    <div className="card h-96 flex flex-col">
      <div className="flex items-center space-x-2 mb-4 pb-4 border-b">
        <FaRobot className="h-5 w-5 text-primary-600" />
        <h3 className="font-medium text-gray-900">Health Assistant</h3>
      </div>

      <div className="flex-1 overflow-y-auto space-y-3 mb-4">
        {messages.map((message) => (
          <div
            key={message.id}
            className={`flex ${message.sender === 'user' ? 'justify-end' : 'justify-start'}`}
          >
            <div className={`flex items-start space-x-2 max-w-xs lg:max-w-md ${
              message.sender === 'user' ? 'flex-row-reverse space-x-reverse' : ''
            }`}>
              <div className={`w-8 h-8 rounded-full flex items-center justify-center ${
                message.sender === 'user' ? 'bg-primary-600' : 'bg-gray-200'
              }`}>
                {message.sender === 'user' ? 
                  <FiUser className="h-4 w-4 text-white" /> : 
                  <FaRobot className="h-4 w-4 text-gray-600" />
                }
              </div>
              <div className={`rounded-lg px-3 py-2 ${
                message.sender === 'user' 
                  ? 'bg-primary-600 text-white' 
                  : 'bg-gray-100 text-gray-900'
              }`}>
                <p className="text-sm">{message.text}</p>
              </div>
            </div>
          </div>
        ))}
      </div>

      <div className="flex space-x-2">
        <input
          type="text"
          value={inputMessage}
          onChange={(e) => setInputMessage(e.target.value)}
          onKeyPress={(e) => e.key === 'Enter' && sendMessage()}
          className="flex-1 input-field"
          placeholder="Type your message..."
        />
        <button
          onClick={sendMessage}
          className="btn-primary px-3"
        >
          <FiSend className="h-4 w-4" />
        </button>
      </div>
    </div>
  );
};

export default ChatBot;