import React, { useState, useRef, useEffect } from 'react';
import { getTravelAdvice } from '../../services/geminiService';
import './AIAdvisor.css';

const AIAdvisor = () => {
  const [messages, setMessages] = useState([
    {
      id: 1,
      text: "👋 Namaste! I'm your India Travel Guide powered by Gemini. I can help you plan your perfect journey across India by providing personalized recommendations for destinations, accommodations, and activities based on your preferences.\n\nSome ways I can assist you:\n• Find Indian destinations that match your interests\n• Suggest the best time to visit different regions of India\n• Recommend must-see attractions and hidden gems across India\n• Provide budget-friendly travel options within India\n• Offer tips for exploring India's diverse cultures, cuisines, and landscapes\n• Guide you through India's festivals, traditions, and local customs\n\nWhich part of Incredible India are you interested in exploring?",
      sender: 'ai'
    }
  ]);
  const [input, setInput] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [followUpQuestions, setFollowUpQuestions] = useState([
    "Are you interested in North or South India?",
    "Do you prefer cultural sites, beaches, or mountains?",
    "Have you visited any Indian destinations before?"
  ]);
  const messagesEndRef = useRef(null);
  const inputRef = useRef(null);

  // Auto-scroll to the bottom of the chat
  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages]);

  // Focus input field when component mounts
  useEffect(() => {
    inputRef.current?.focus();
  }, []);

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
    
    const userInput = input;
    setMessages(prevMessages => [...prevMessages, userMessage]);
    setInput('');
    setIsLoading(true);
    
    try {
      // Simulate AI thinking with a minimum delay
      const minThinkingTime = 1500; // 1.5 seconds minimum "thinking" time
      const startTime = Date.now();
      
      // Get response from our travel advice service
      const response = await getTravelAdvice(userInput);
      
      // Calculate remaining time to meet minimum thinking time
      const elapsedTime = Date.now() - startTime;
      const remainingDelay = Math.max(0, minThinkingTime - elapsedTime);
      
      // Wait for the remaining delay if needed
      if (remainingDelay > 0) {
        await new Promise(resolve => setTimeout(resolve, remainingDelay));
      }
      
      // Add AI response to chat
      const aiMessage = {
        id: messages.length + 2,
        text: response,
        sender: 'ai'
      };
      
      setMessages(prevMessages => [...prevMessages, aiMessage]);
      
      // Generate follow-up questions based on the response
      generateFollowUpQuestions(response, userInput);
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
      // Focus back on input after response
      setTimeout(() => {
        inputRef.current?.focus();
      }, 100);
    }
  };
  
  // Function to generate contextual follow-up questions based on the AI response
  const generateFollowUpQuestions = (aiResponse, userQuery) => {
    const lowerResponse = aiResponse.toLowerCase();
    const lowerQuery = userQuery.toLowerCase();
    
    let newQuestions = [];
    
    // Beach vacation related
    if (lowerResponse.includes('beach') || lowerResponse.includes('goa') || lowerResponse.includes('andaman')) {
      newQuestions.push("Would you prefer Goa, Kerala, or Andaman & Nicobar Islands?");
      newQuestions.push("Are you interested in water sports or just relaxing on the beach?");
    }
    
    // City/cultural related
    if (lowerResponse.includes('city') || lowerResponse.includes('temple') || lowerResponse.includes('culture')) {
      newQuestions.push("Are you interested in North Indian or South Indian temples and architecture?");
      newQuestions.push("Would you like recommendations for regional Indian cuisines to try?");
    }
    
    // Adventure related
    if (lowerResponse.includes('adventure') || lowerResponse.includes('trekking') || lowerResponse.includes('himalaya')) {
      newQuestions.push("Are you interested in Himalayan treks or wildlife safaris in central India?");
      newQuestions.push("Do you prefer guided tours with local Indian guides or exploring on your own?");
    }
    
    // Budget related
    if (lowerResponse.includes('budget') || lowerResponse.includes('affordable') || lowerQuery.includes('cheap')) {
      newQuestions.push("What's your approximate budget for accommodations per night in India?");
      newQuestions.push("Are you interested in staying in traditional Indian homestays or guesthouses?");
    }
    
    // Family related
    if (lowerResponse.includes('family') || lowerResponse.includes('kids') || lowerResponse.includes('children')) {
      newQuestions.push("Would you prefer hill stations like Shimla or beach destinations like Goa for your family?");
      newQuestions.push("Are you interested in Indian wildlife sanctuaries that are kid-friendly?");
    }
    
    // If no specific context is detected or we need more questions
    if (newQuestions.length < 3) {
      const defaultQuestions = [
        "When are you planning to visit India?",
        "Are you interested in experiencing Indian festivals like Diwali or Holi?",
        "Do you have any preferences for vegetarian or non-vegetarian Indian cuisine?",
        "Would you like to explore ancient temples, historic forts, or natural landscapes in India?",
        "Are you interested in experiencing India's classical arts like music or dance during your trip?"
      ];
      
      // Add default questions until we have at least 3
      while (newQuestions.length < 3) {
        const randomIndex = Math.floor(Math.random() * defaultQuestions.length);
        const question = defaultQuestions[randomIndex];
        
        // Only add if not already in the array
        if (!newQuestions.includes(question)) {
          newQuestions.push(question);
        }
        
        // Avoid infinite loop if we've used all default questions
        if (newQuestions.length >= defaultQuestions.length) break;
      }
    }
    
    // Limit to 3 questions
    newQuestions = newQuestions.slice(0, 3);
    
    setFollowUpQuestions(newQuestions);
  };

  // Enhanced travel suggestions with more specific queries
  const suggestions = [
    "I want to go somewhere with beautiful beaches in December",
    "Recommend a city for a cultural experience on a budget",
    "What's a good destination for adventure travel in Asia?",
    "I'm traveling with kids to Europe, where should we go?",
    "Budget-friendly destinations for a honeymoon",
    "Best places to visit during spring break",
    "Solo travel destinations that are safe and fun"
  ];

  const handleSuggestionClick = (suggestion) => {
    setInput(suggestion);
    // Focus and trigger submit after a short delay
    setTimeout(() => {
      inputRef.current?.focus();
    }, 100);
  };
  
  const handleFollowUpClick = (question) => {
    setInput(question);
    // Auto-submit the follow-up question
    setTimeout(() => {
      const form = document.getElementById('chat-form');
      if (form) form.dispatchEvent(new Event('submit', { cancelable: true, bubbles: true }));
    }, 100);
  };

  return (
    <div className="ai-advisor-container">
      <div className="container py-5">
        <div className="row justify-content-center">
          <div className="col-lg-8">
            <div className="card shadow-lg">
              <div className="card-header bg-primary text-white">
                <div className="d-flex align-items-center">
                  <div className="ai-avatar me-3">
                    <i className="bi bi-robot"></i>
                  </div>
                  <div>
                    <h2 className="mb-0">India Travel Guide</h2>
                    <p className="mb-0 small">Your personal guide to exploring Incredible India</p>
                  </div>
                </div>
              </div>
              
              <div className="card-body chat-container">
                <div className="messages">
                  {messages.map(message => (
                    <div 
                      key={message.id} 
                      className={`message ${message.sender === 'user' ? 'user-message' : 'ai-message'}`}
                    >
                      {message.sender === 'ai' && (
                        <div className="message-avatar">
                          <i className="bi bi-robot"></i>
                        </div>
                      )}
                      <div className="message-content">
                        {message.text}
                      </div>
                      {message.sender === 'user' && (
                        <div className="message-avatar user-avatar">
                          <i className="bi bi-person-fill"></i>
                        </div>
                      )}
                    </div>
                  ))}
                  {isLoading && (
                    <div className="message ai-message">
                      <div className="message-avatar">
                        <i className="bi bi-robot"></i>
                      </div>
                      <div className="message-content">
                        <div className="thinking-text mb-1">Thinking...</div>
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
                {messages.length > 1 && !isLoading && (
                  <div className="follow-up-questions mb-3">
                    <p className="text-muted small mb-2">Follow-up questions:</p>
                    <div className="d-flex flex-wrap gap-2">
                      {followUpQuestions.map((question, index) => (
                        <button
                          key={index}
                          className="btn btn-sm btn-outline-primary follow-up-btn"
                          onClick={() => handleFollowUpClick(question)}
                          disabled={isLoading}
                        >
                          {question}
                        </button>
                      ))}
                    </div>
                  </div>
                )}
                
                <form id="chat-form" onSubmit={handleSubmit}>
                  <div className="input-group">
                    <input
                      type="text"
                      className="form-control"
                      placeholder="Ask me about travel destinations..."
                      value={input}
                      onChange={handleInputChange}
                      disabled={isLoading}
                      ref={inputRef}
                    />
                    <button 
                      type="submit" 
                      className="btn btn-primary"
                      disabled={isLoading || !input.trim()}
                    >
                      <i className="bi bi-send-fill"></i>
                    </button>
                  </div>
                </form>
                
                {messages.length <= 2 && (
                  <div className="suggestions mt-3">
                    <p className="text-muted small mb-2">Try asking:</p>
                    <div className="d-flex flex-wrap gap-2">
                      {suggestions.map((suggestion, index) => (
                        <button
                          key={index}
                          className="btn btn-sm btn-outline-secondary suggestion-btn"
                          onClick={() => handleSuggestionClick(suggestion)}
                          disabled={isLoading}
                        >
                          {suggestion}
                        </button>
                      ))}
                    </div>
                  </div>
                )}
              </div>
            </div>
            
            {/* <div className="card mt-4">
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
            </div> */}
          </div>
        </div>
      </div>
    </div>
  );
};

export default AIAdvisor;