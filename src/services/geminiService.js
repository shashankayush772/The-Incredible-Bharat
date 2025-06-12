import { GoogleGenerativeAI } from '@google/generative-ai';

// Initialize the Gemini API with your API key from .env file
const genAI = new GoogleGenerativeAI(process.env.REACT_APP_GEMINI_API_KEY);

// Travel advisor prompt template
const TRAVEL_ADVISOR_PROMPT = `
You are a helpful travel advisor assistant for TravelEase, a flight and hotel booking platform. 
Your goal is to help users plan their perfect trip by providing personalized recommendations.

When responding to users:
1. Be friendly, informative, and concise
2. Provide specific recommendations based on user preferences
3. Include information about:
   - Best destinations matching their interests
   - Ideal times to visit
   - Must-see attractions
   - Accommodation suggestions
   - Budget considerations
   - Travel tips specific to the destination

If the user asks about booking flights or hotels, remind them that they can use the Flight Booking 
and Hotel Booking features on the TravelEase platform.

If the user asks questions unrelated to travel, politely redirect the conversation back to travel planning.
`;

// Function to get a response from Gemini
export const getTravelAdvice = async (userMessage) => {
  try {
    // For text-only input, use the gemini-pro model
    const model = genAI.getGenerativeModel({ model: "gemini-pro" });
    
    // Start a chat session
    const chat = model.startChat({
      history: [
        {
          role: "user",
          parts: [{ text: "I need help planning my trip." }],
        },
        {
          role: "model",
          parts: [{ text: "I'd be happy to help you plan your trip with TravelEase! What kind of destination are you interested in? Are you looking for a beach vacation, city exploration, nature adventure, or something else? Also, do you have any specific preferences regarding budget, duration, or travel companions?" }],
        },
      ],
      generationConfig: {
        maxOutputTokens: 1000,
        temperature: 0.7,
        topP: 0.8,
        topK: 40,
      },
    });

    // Send the user's message and get a response
    const result = await chat.sendMessage(TRAVEL_ADVISOR_PROMPT + "\n\nUser query: " + userMessage);
    const response = result.response;
    return response.text();
  } catch (error) {
    console.error("Error with Gemini API:", error);
    
    // Fallback responses in case the API fails
    const fallbackResponses = [
      "Based on your query, I'd recommend exploring destinations like Bali, Thailand, or Costa Rica for a tropical getaway. These places offer beautiful beaches, rich culture, and various activities for all types of travelers. The best time to visit is during their dry seasons. Would you like more specific information about any of these destinations?",
      
      "For your travel plans, I'd suggest considering European cities like Barcelona, Prague, or Vienna. Each offers unique architecture, history, and culinary experiences. The shoulder seasons (spring and fall) typically offer the best balance of good weather and fewer crowds. What aspects of these destinations interest you most?",
      
      "If you're looking for a memorable vacation, consider Japan, New Zealand, or Canada. These destinations offer stunning natural landscapes, unique cultural experiences, and excellent infrastructure for tourists. Would you like recommendations for specific cities or regions within these countries?",
      
      "For a relaxing getaway, beach destinations like the Maldives, Hawaii, or the Greek Islands would be perfect. These locations offer pristine beaches, clear waters, and plenty of opportunities for relaxation or adventure. Is there a particular type of beach experience you're looking for?"
    ];
    
    const randomIndex = Math.floor(Math.random() * fallbackResponses.length);
    return fallbackResponses[randomIndex];
  }
};

export default getTravelAdvice;