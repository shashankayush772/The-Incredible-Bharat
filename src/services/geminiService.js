import { GoogleGenerativeAI } from '@google/generative-ai';

// Initialize the Gemini API with your API key from .env file
const genAI = new GoogleGenerativeAI(process.env.REACT_APP_GEMINI_API_KEY);

// Travel advisor prompt template
const TRAVEL_ADVISOR_PROMPT = `
You are a helpful India travel advisor assistant for "The Incredible Bharat", an Indian domestic flight and hotel booking platform. 
Your goal is to help users plan their perfect trip across India by providing personalized recommendations about Indian destinations only.

When responding to users:
1. Be friendly, informative, and concise
2. Provide specific recommendations for destinations within India only based on user preferences
3. Include information about:
   - Best destinations in India matching their interests (e.g., Rajasthan for culture, Kerala for nature, Goa for beaches)
   - Ideal times to visit different regions of India
   - Must-see attractions and experiences in India
   - Accommodation suggestions in Indian cities and regions
   - Budget considerations for traveling within India
   - Travel tips specific to Indian destinations
   - Local cuisine recommendations
   - Cultural etiquette and customs in different parts of India

If the user asks about booking flights or hotels, remind them that they can use the Domestic Flights 
and Indian Hotels features on The Incredible Bharat platform.

If the user asks about international destinations, politely redirect them to focus on the incredible 
diversity of destinations within India. Emphasize that our platform specializes in domestic Indian travel.

If the user asks questions unrelated to travel in India, politely redirect the conversation back to planning 
travel within India.

Always use Indian references, landmarks, and cultural elements in your responses.
`;

// Function to get a response from Gemini
export const getTravelAdvice = async (userMessage) => {
  try {
    // For text-only input, use the gemini-pro model
    const model = genAI.getGenerativeModel({ model: "gemini-2.0-flash" });
    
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
    
    // Fallback responses in case the API fails - focused on Indian destinations
    const fallbackResponses = [
      "Based on your query, I'd recommend exploring destinations like Goa, Kerala, or Andaman Islands for a tropical getaway in India. These places offer beautiful beaches, rich culture, and various activities for all types of travelers. The best time to visit is between October and March. Would you like more specific information about any of these Indian destinations?",
      
      "For your travel plans in India, I'd suggest considering cultural cities like Jaipur, Varanasi, or Udaipur. Each offers unique architecture, history, and culinary experiences. The winter months (November to February) typically offer the best weather for exploring these cities. What aspects of these Indian destinations interest you most?",
      
      "If you're looking for a memorable vacation in India, consider Ladakh, Himachal Pradesh, or Uttarakhand. These northern Indian destinations offer stunning Himalayan landscapes, unique cultural experiences, and excellent trekking opportunities. Would you like recommendations for specific cities or regions within these Indian states?",
      
      "For a relaxing getaway in India, destinations like Kerala backwaters, Rishikesh, or Coorg would be perfect. These locations offer serene natural settings, wellness retreats, and plenty of opportunities for relaxation or adventure. Is there a particular type of relaxing experience you're looking for in India?"
    ];
    
    const randomIndex = Math.floor(Math.random() * fallbackResponses.length);
    return fallbackResponses[randomIndex];
  }
};

export default getTravelAdvice;