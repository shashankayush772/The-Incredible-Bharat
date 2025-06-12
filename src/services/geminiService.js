import { GoogleGenerativeAI } from '@google/generative-ai';

// Initialize the Gemini API with your API key
const genAI = new GoogleGenerativeAI(process.env.REACT_APP_GEMINI_API_KEY);

// Travel advisor prompt template
const TRAVEL_ADVISOR_PROMPT = `
You are a helpful travel advisor assistant. Your goal is to help users plan their perfect trip.
Provide personalized recommendations for destinations, flights, hotels, and activities based on the user's preferences.
Be friendly, informative, and concise in your responses.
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
          parts: [{ text: "I'd be happy to help you plan your trip! What kind of destination are you interested in? Are you looking for a beach vacation, city exploration, nature adventure, or something else? Also, do you have any specific preferences regarding budget, duration, or travel companions?" }],
        },
      ],
      generationConfig: {
        maxOutputTokens: 1000,
      },
    });

    // Send the user's message and get a response
    const result = await chat.sendMessage(userMessage);
    const response = result.response;
    return response.text();
  } catch (error) {
    console.error("Error with Gemini API:", error);
    return "Sorry, I encountered an error while processing your request. Please try again later.";
  }
};

export default getTravelAdvice;