/**
 * Gemini AI Integration for HackIntake
 * Provides AI-powered chat support using Google's Gemini API
 */

const GEMINI_API_KEY = 'AIzaSyDRTAQ7kGWZ1n5o1zc5xcSOJUdJAYcSPe0';
const GEMINI_API_URL = 'https://generativelanguage.googleapis.com/v1beta/models/gemini-pro:generateContent';

export interface GeminiMessage {
  role: 'user' | 'model';
  parts: { text: string }[];
}

export interface GeminiResponse {
  candidates: Array<{
    content: {
      parts: Array<{ text: string }>;
      role: string;
    };
    finishReason: string;
    index: number;
  }>;
  promptFeedback?: {
    safetyRatings: Array<{
      category: string;
      probability: string;
    }>;
  };
}

/**
 * Sends a message to Gemini AI and gets a response
 */
export const sendMessageToGemini = async (
  message: string,
  conversationHistory: GeminiMessage[] = []
): Promise<string> => {
  try {
    const systemContext = `You are an AI assistant for HackIntake, a hackathon management platform. 
    
Your role is to help users with:
- Submitting problem statements
- Understanding the mentor review process
- Using the AI Generator feature
- Managing their account and settings
- Team collaboration
- Bookmarks and favorites
- Categories and tags
- Notifications
- Login and authentication issues
- Technical support

Be friendly, concise, and helpful. Use emojis occasionally to make responses more engaging.
Format responses with bullet points and numbered lists when appropriate.
Keep responses under 300 words for better readability.`;

    const messages: GeminiMessage[] = [
      {
        role: 'user',
        parts: [{ text: systemContext }],
      },
      ...conversationHistory,
      {
        role: 'user',
        parts: [{ text: message }],
      },
    ];

    const response = await fetch(`${GEMINI_API_URL}?key=${GEMINI_API_KEY}`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        contents: messages.map(msg => ({
          role: msg.role,
          parts: msg.parts,
        })),
        generationConfig: {
          temperature: 0.7,
          topK: 40,
          topP: 0.95,
          maxOutputTokens: 1024,
        },
        safetySettings: [
          {
            category: 'HARM_CATEGORY_HARASSMENT',
            threshold: 'BLOCK_MEDIUM_AND_ABOVE',
          },
          {
            category: 'HARM_CATEGORY_HATE_SPEECH',
            threshold: 'BLOCK_MEDIUM_AND_ABOVE',
          },
          {
            category: 'HARM_CATEGORY_SEXUALLY_EXPLICIT',
            threshold: 'BLOCK_MEDIUM_AND_ABOVE',
          },
          {
            category: 'HARM_CATEGORY_DANGEROUS_CONTENT',
            threshold: 'BLOCK_MEDIUM_AND_ABOVE',
          },
        ],
      }),
    });

    if (!response.ok) {
      const errorData = await response.json().catch(() => ({}));
      throw new Error(
        `Gemini API error: ${response.status} ${response.statusText}. ${
          errorData.error?.message || ''
        }`
      );
    }

    const data: GeminiResponse = await response.json();

    if (!data.candidates || data.candidates.length === 0) {
      throw new Error('No response from Gemini AI');
    }

    const aiResponse = data.candidates[0].content.parts[0].text;
    return aiResponse;
  } catch (error) {
    console.error('Error calling Gemini API:', error);
    
    // Fallback to basic response if API fails
    return getFallbackResponse(message);
  }
};

/**
 * Fallback response when API is unavailable
 */
const getFallbackResponse = (query: string): string => {
  const lowerQuery = query.toLowerCase();

  if (lowerQuery.includes('submit') || lowerQuery.includes('problem')) {
    return "To submit a problem statement:\n\n1. Go to the Dashboard screen\n2. Tap the '+' button\n3. Fill in the required details\n4. Tap 'Submit Problem'\n\nYour problem will be sent to mentors for review!";
  }

  if (lowerQuery.includes('mentor') || lowerQuery.includes('review')) {
    return "📋 Mentor Review Process:\n\nMentors review all submitted problems and can approve, reject, or highlight them. You'll receive notifications for any status changes!";
  }

  if (lowerQuery.includes('ai') || lowerQuery.includes('generator')) {
    return "🤖 AI Generator:\n\n1. Go to the 'AI' tab\n2. Enter a topic\n3. Tap 'Generate Problem Statement'\n4. Review and submit!";
  }

  return "I'm here to help! 🤝\n\nI can assist with:\n• 📝 Submitting problems\n• 👥 Team management\n• 🤖 AI Generator usage\n• ⚙️ Account settings\n\nPlease ask a specific question!";
};

/**
 * Generate a problem statement using Gemini AI
 */
export const generateProblemStatement = async (topic: string): Promise<{
  title: string;
  description: string;
  category: string;
  tags: string[];
}> => {
  try {
    const prompt = `Generate a hackathon problem statement for the topic: "${topic}"

Please provide:
1. A compelling title (max 50 characters)
2. A detailed description (200-300 words) that includes:
   - Problem background
   - Expected solution approach
   - User benefits
   - Technical requirements
3. A suitable category (one of: Web Development, Mobile Development, AI/ML, Blockchain, IoT, Cybersecurity, Healthcare, Education, Finance, Environment, Social Impact)
4. 3-5 relevant tags

Format your response as JSON:
{
  "title": "...",
  "description": "...",
  "category": "...",
  "tags": ["...", "..."]
}`;

    const response = await fetch(`${GEMINI_API_URL}?key=${GEMINI_API_KEY}`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        contents: [
          {
            role: 'user',
            parts: [{ text: prompt }],
          },
        ],
        generationConfig: {
          temperature: 0.8,
          topK: 40,
          topP: 0.95,
          maxOutputTokens: 2048,
        },
      }),
    });

    if (!response.ok) {
      throw new Error(`API error: ${response.status}`);
    }

    const data: GeminiResponse = await response.json();
    const aiResponse = data.candidates[0].content.parts[0].text;

    // Extract JSON from the response
    const jsonMatch = aiResponse.match(/\{[\s\S]*\}/);
    if (!jsonMatch) {
      throw new Error('Invalid response format');
    }

    const result = JSON.parse(jsonMatch[0]);
    return result;
  } catch (error) {
    console.error('Error generating problem statement:', error);
    
    // Return a fallback problem statement
    return {
      title: `${topic} Innovation Challenge`,
      description: `Develop an innovative solution for ${topic}. The solution should address key challenges in this domain and provide measurable benefits to users. Consider scalability, user experience, and technical feasibility in your implementation.`,
      category: 'Technology',
      tags: [topic.toLowerCase(), 'innovation', 'hackathon'],
    };
  }
};
