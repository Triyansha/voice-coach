import { GoogleGenAI, Modality } from "@google/genai";
import { CompanionPersonality, WorkoutStats } from "../types";
import { USER_NAME } from "../constants";

// Initialize the Gemini client
const getClient = () => {
  const apiKey = process.env.API_KEY;
  if (!apiKey) {
    console.warn("API Key missing. Gemini features will fail.");
  }
  return new GoogleGenAI({ apiKey: apiKey || 'MISSING_KEY' });
};

export const generateGreeting = async (
  workoutType: string,
  personality: CompanionPersonality
): Promise<string> => {
  const ai = getClient();

  const prompt = `
    Task: Generate an introductory welcome message for a workout.
    User Name: ${USER_NAME}
    Workout Type: ${workoutType}
    
    Instructions:
    1. You MUST start with "Welcome to your ${workoutType} workout, ${USER_NAME}" (or a variation that fits your persona).
    2. Then, add 2-3 sentences introducing yourself as their companion and setting the tone based on your specific personality.
    3. Be conversational, natural, and engaging. Do not sound robotic.
  `;

  try {
    const response = await ai.models.generateContent({
      model: 'gemini-2.5-flash',
      contents: prompt,
      config: {
        systemInstruction: personality.systemPrompt,
        temperature: 1.0, // High temperature for more natural/varied speech
      }
    });
    
    return response.text || `Welcome to your ${workoutType}, ${USER_NAME}. Let's begin.`;
  } catch (error) {
    console.error("Error generating greeting:", error);
    return `Welcome to your ${workoutType}, ${USER_NAME}. Ready to start?`;
  }
};

export const generateCoachingTip = async (
  stats: WorkoutStats,
  personality: CompanionPersonality,
  workoutType: string,
  context: string = "mid-workout"
): Promise<string> => {
  const ai = getClient();
  
  const prompt = `
    Context: ${context}
    User Name: ${USER_NAME}
    Current Workout Activity: ${workoutType}
    
    Current Live Stats:
    - Heart Rate: ${stats.heartRate} bpm
    - Calories Burned: ${stats.calories}
    - Duration: ${Math.floor(stats.duration / 60)}m ${stats.duration % 60}s
    - Heart Rate Zone: ${stats.zone}
    
    Task: Generate a spoken audio script (3-4 sentences).
    Goal: Motivate, entertain, or guide ${USER_NAME} based on your persona.
    
    Requirements:
    - Use the user's name naturally.
    - Reference the specific workout type (${workoutType}).
    - React to the stats (e.g., if HR is high, acknowledge the intensity).
    - Keep it purely spoken word (no emojis, no markdown).
  `;

  try {
    const response = await ai.models.generateContent({
      model: 'gemini-2.5-flash',
      contents: prompt,
      config: {
        systemInstruction: personality.systemPrompt,
        temperature: 0.9,
      }
    });
    
    return response.text || `You're doing great, ${USER_NAME}. Keep pushing!`;
  } catch (error) {
    console.error("Error generating tip:", error);
    return `Great job ${USER_NAME}, keep it up!`;
  }
};

export const generateFinalFeedback = async (
  stats: WorkoutStats,
  personality: CompanionPersonality,
  workoutType: string
): Promise<string> => {
  const ai = getClient();

  const prompt = `
    The user, ${USER_NAME}, just finished their ${workoutType}.
    
    Final Stats:
    - Total Duration: ${Math.floor(stats.duration / 60)}m ${stats.duration % 60}s
    - Total Calories: ${stats.calories}
    - Average Heart Rate: ${stats.heartRate} bpm

    Task: Give them a final wrap-up message (3-4 sentences).
    Requirements:
    - Congratulate ${USER_NAME}.
    - Mention the specific workout type.
    - Give a specific comment on their effort based on your persona.
  `;

  try {
    const response = await ai.models.generateContent({
      model: 'gemini-2.5-flash',
      contents: prompt,
      config: {
        systemInstruction: personality.systemPrompt,
        temperature: 0.9,
      }
    });
    
    return response.text || `Workout complete. Excellent work today, ${USER_NAME}!`;
  } catch (error) {
    console.error("Error generating final tip:", error);
    return `Workout complete. Excellent work today, ${USER_NAME}!`;
  }
};

export const generateSpeech = async (text: string, voiceName: string): Promise<string | null> => {
  const ai = getClient();
  
  try {
    const response = await ai.models.generateContent({
      model: "gemini-2.5-flash-preview-tts",
      contents: [{ parts: [{ text: text }] }],
      config: {
        responseModalities: [Modality.AUDIO],
        speechConfig: {
            voiceConfig: {
              prebuiltVoiceConfig: { voiceName: voiceName },
            },
        },
      },
    });

    const audioData = response.candidates?.[0]?.content?.parts?.[0]?.inlineData?.data;
    return audioData || null;
  } catch (error) {
    console.error("Error generating speech:", error);
    return null;
  }
};