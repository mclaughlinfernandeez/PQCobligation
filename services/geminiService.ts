import { GoogleGenAI, Chat } from "@google/genai";
import type { ChatMessage, ChatSession } from '../types';

let ai: GoogleGenAI | null = null;

const getAi = (): GoogleGenAI => {
    if (!ai) {
        if (!process.env.API_KEY) {
            throw new Error("API_KEY environment variable not set");
        }
        ai = new GoogleGenAI({ apiKey: process.env.API_KEY });
    }
    return ai;
};

export const createChatSession = (systemInstruction: string): Chat => {
    const genAI = getAi();
    return genAI.chats.create({
        model: 'gemini-2.5-flash',
        config: {
            systemInstruction: systemInstruction,
        },
    });
};

export const sendMessageToAI = async (
    chatSession: ChatSession,
    userMessage: string
): Promise<ReadableStream<GenerateContentResponse>> => {
    if (!chatSession.chat) {
        throw new Error("Chat session not initialized");
    }

    const response = await chatSession.chat.sendMessageStream({ message: userMessage });

    // FIX: The `sendMessageStream` method returns a Streamable object, which has a `stream` property.
    // The check for `getReader` was incorrect on the Streamable object.
    if (!response || !response.stream) {
        throw new Error("Failed to get streaming response");
    }

    return response.stream;
};

// This type is a stand-in as the actual GenerateContentResponse from the SDK is complex.
// We only care about the text() method for this app.
export interface GenerateContentResponse {
    text: string;
}