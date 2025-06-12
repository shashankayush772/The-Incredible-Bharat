import React, { useState, useRef, useEffect } from 'react';
import { getTravelAdvice } from '../../services/geminiService';
import './AIAdvisor.css';

const AIAdvisor = () => {
  const [messages, setMessages] = useState([
    {
      id: 1,
      text: "Hello! I'm your AI Travel Advisor. I can help you plan your perfect trip. What kind of destination are you interested in?",
      sender: 'ai'
    }
  ]);
  const [input, setInput] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const messagesEndRef = useRef(null);

  // Auto-scroll to the bottom of the chat
  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages]);

  const handleInputChange = (e) => {
    setInput(e.target.value);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    
    if (!input.trim()) return;
    
    // Add user message to chat
    const userMessage = {
      id: messages.length + 1,
      text: input,
      sender: 'user'
    };
    
    setMessages(prevMessages => [...prevMessages, userMessage]);
    setInput('');
    setIsLoading(true);
    
    try {
      // Get response from Gemini AI
      const response = await getTravelAdvice(input);
      
      // Add AI response to chat
      const aiMessage = {
        id: messages.length + 2,
        text: response,
        sender: 'ai'
      };
      
      setMessages(prevMessages => [...prevMessages, aiMessage]);
    } catch (error) {
      console.error('Error getting AI response:', error);
      
      // Add error message
      const errorMessage = {
        id: messages.length + 2,
        text: "I'm sorry, I encountered an error. Please try again later.",
        sender: 'ai'
      };
      
      setMessages(prevMessages => [...prevMessages, errorMessage]);
    } finally {
      setIsLoading(false);
    }
  };

  // Sample travel suggestions
  const suggestions = [
    "I want to go somewhere with beautiful beaches",
    "Recommend a city for a cultural experience",
    "What's a good destination for adventure travel?",
    "I'm traveling with kids, where should we go?",
    "Budget-friendly destinations in Europe"
  ];

  const handleSuggestionClick = (suggestion) => {
    setInput(suggestion);
  };

  return (
    <div className="ai-advisor-container">
      <div className="container py-5">
        <div className="row justify-content-center">
          <div className="col-lg-8">
            <div className="card shadow-lg">
              <div className="card-header bg-primary text-white">
                <h2 className="mb-0">AI Travel Advisor</h2>
                <p className="mb-0">Powered by Gemini AI</p>
              </div>
              
              <div className="card-body chat-container">
                <div className="messages">
                  {messages.map(message => (
                    <div 
                      key={message.id} 
                      className={`message ${message.sender === 'user' ? 'user-message' : 'ai-message'}`}
                    >
                      <div className="message-content">
                        {message.text}
                      </div>
                    </div>
                  ))}
                  {isLoading && (
                    <div className="message ai-message">
                      <div className="message-content">
                        <div className="typing-indicator">
                          <span></span>
                          <span></span>
                          <span></span>
                        </div>
                      </div>
                    </div>
                  )}
                  <div ref={messagesEndRef} />
                </div>
              </div>
              
              <div className="card-footer">
                <form onSubmit={handleSubmit}>
                  <div className="input-group">
                    <input
                      type="text"
                      className="form-control"
                      placeholder="Ask me about travel destinations..."
                      value={input}
                      onChange={handleInputChange}
                      disabled={isLoading}
                    />
                    <button 
                      type="submit" 
                      className="btn btn-primary"
                      disabled={isLoading || !input.trim()}
                    >
                      <i className="bi bi-send"></i>
                    </button>
                  </div>
                </form>
                
                <div className="suggestions mt-3">
                  <p className="text-muted small mb-2">Try asking:</p>
                  <div className="d-flex flex-wrap gap-2">
                    {suggestions.map((suggestion, index) => (
                      <button
                        key={index}
                        className="btn btn-sm btn-outline-secondary suggestion-btn"
                        onClick={() => handleSuggestionClick(suggestion)}
                      >
                        {suggestion}
                      </button>
                    ))}
                  </div>
                </div>
              </div>
            </div>
            
            <div className="card mt-4">
              <div className="card-body">
                <h5 className="card-title">How can the AI Travel Advisor help you?</h5>
                <ul className="mb-0">
                  <li>Get personalized destination recommendations</li>
                  <li>Learn about the best time to visit specific locations</li>
                  <li>Discover must-see attractions and hidden gems</li>
                  <li>Get tips on local cuisine and cultural experiences</li>
                  <li>Find budget-friendly travel options</li>
                </ul>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default AIAdvisor;