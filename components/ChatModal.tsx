import React, { useState, useEffect, useRef, useCallback } from 'react';
import { createChatSession, sendMessageToAI, GenerateContentResponse } from '../services/geminiService';
import type { ChatMessage, ChatSession } from '../types';
import { CloseIcon } from './icons/CloseIcon';
import { SendIcon } from './icons/SendIcon';
import { UserIcon } from './icons/UserIcon';
import { BrainCircuitIcon } from './icons/BrainCircuitIcon';

interface ChatModalProps {
  onClose: () => void;
  systemInstruction: string;
}

const TypingIndicator = () => (
  <div className="flex items-center space-x-1">
    <span className="w-2 h-2 bg-indigo-400 rounded-full animate-bounce [animation-delay:-0.3s]"></span>
    <span className="w-2 h-2 bg-indigo-400 rounded-full animate-bounce [animation-delay:-0.15s]"></span>
    <span className="w-2 h-2 bg-indigo-400 rounded-full animate-bounce"></span>
  </div>
);

export const ChatModal: React.FC<ChatModalProps> = ({ onClose, systemInstruction }) => {
  const [session, setSession] = useState<ChatSession>({ chat: null, history: [] });
  const [userInput, setUserInput] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const messagesEndRef = useRef<HTMLDivElement>(null);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  };
  
  useEffect(scrollToBottom, [session.history]);

  const initializeChat = useCallback(() => {
    try {
      const newChat = createChatSession(systemInstruction);
      setSession({ chat: newChat, history: [] });
    } catch (error) {
      console.error('Failed to initialize chat:', error);
      setSession(s => ({...s, history: [{ role: 'model', parts: [{ text: "Error: Could not initialize AI assistant. Please check your API key."}]}]}));
    }
  }, [systemInstruction]);

  useEffect(() => {
    initializeChat();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const handleSendMessage = async () => {
    if (!userInput.trim() || isLoading || !session.chat) return;

    const newUserMessage: ChatMessage = { role: 'user', parts: [{ text: userInput }] };
    setSession(prev => ({ ...prev, history: [...prev.history, newUserMessage] }));
    setUserInput('');
    setIsLoading(true);

    let currentModelResponse = '';
    
    try {
        const stream = await sendMessageToAI(session, userInput);
        const reader = stream.getReader();

        const read = async () => {
          const { done, value } = await reader.read();
          if (done) {
            setIsLoading(false);
            setSession(prev => {
                const updatedHistory = [...prev.history];
                if (updatedHistory[updatedHistory.length - 1]?.role === 'model') {
                    updatedHistory[updatedHistory.length - 1] = { role: 'model', parts: [{ text: currentModelResponse }] };
                }
                return { ...prev, history: updatedHistory };
            });
            return;
          }
          
          // FIX: The stream provides GenerateContentResponse objects, not raw bytes.
          // The TextDecoder and subsequent JSON parsing were incorrect.
          // We can directly access the `.text` property of each chunk.
          const chunkText = value.text;
          
          if(chunkText){
             currentModelResponse += chunkText;

              setSession(prev => {
                  const updatedHistory = [...prev.history];
                  if (updatedHistory[updatedHistory.length - 1]?.role === 'model') {
                      updatedHistory[updatedHistory.length - 1].parts[0].text = currentModelResponse;
                  } else {
                      updatedHistory.push({ role: 'model', parts: [{ text: currentModelResponse }] });
                  }
                  return { ...prev, history: updatedHistory };
              });
          }
          
          await read();
        };

        await read();

    } catch (error) {
        console.error('Error sending message:', error);
        const errorMessage = { role: 'model' as const, parts: [{ text: 'Sorry, I encountered an error. Please try again.' }] };
        setSession(prev => ({ ...prev, history: [...prev.history, errorMessage] }));
        setIsLoading(false);
    }
  };

  const handleKeyPress = (e: React.KeyboardEvent<HTMLInputElement>) => {
    if (e.key === 'Enter') {
      handleSendMessage();
    }
  };

  return (
    <div className="fixed inset-0 bg-black bg-opacity-60 z-50 flex justify-center items-center p-4">
      <div className="bg-gray-800 border border-gray-700 rounded-lg shadow-2xl w-full max-w-2xl h-[80vh] flex flex-col">
        <header className="flex justify-between items-center p-4 border-b border-gray-700">
          <h3 className="text-lg font-bold text-cyan-400">Framework AI Assistant</h3>
          <button onClick={onClose} className="text-gray-400 hover:text-white">
            <CloseIcon className="w-6 h-6" />
          </button>
        </header>
        
        <div className="flex-1 overflow-y-auto p-4 space-y-4">
          {session.history.map((msg, index) => (
            <div key={index} className={`flex items-start gap-3 ${msg.role === 'user' ? 'justify-end' : ''}`}>
              {msg.role === 'model' && (
                <div className="w-8 h-8 rounded-full bg-indigo-600 flex items-center justify-center flex-shrink-0">
                  <BrainCircuitIcon className="w-5 h-5 text-white" />
                </div>
              )}
              <div className={`max-w-md p-3 rounded-lg ${
                msg.role === 'user' 
                  ? 'bg-indigo-600 text-white rounded-br-none' 
                  : 'bg-gray-700 text-gray-300 rounded-bl-none'
              }`}>
                <p className="text-sm whitespace-pre-wrap">{msg.parts[0].text}</p>
              </div>
              {msg.role === 'user' && (
                <div className="w-8 h-8 rounded-full bg-gray-600 flex items-center justify-center flex-shrink-0">
                  <UserIcon className="w-5 h-5 text-white" />
                </div>
              )}
            </div>
          ))}
          {isLoading && session.history[session.history.length - 1]?.role !== 'model' && (
             <div className="flex items-start gap-3">
                 <div className="w-8 h-8 rounded-full bg-indigo-600 flex items-center justify-center flex-shrink-0">
                  <BrainCircuitIcon className="w-5 h-5 text-white" />
                </div>
                <div className="max-w-md p-3 rounded-lg bg-gray-700 text-gray-300 rounded-bl-none">
                  <TypingIndicator />
                </div>
             </div>
          )}
          <div ref={messagesEndRef} />
        </div>

        <div className="p-4 border-t border-gray-700">
          <div className="flex items-center bg-gray-700 rounded-lg px-2">
            <input
              type="text"
              value={userInput}
              onChange={(e) => setUserInput(e.target.value)}
              onKeyPress={handleKeyPress}
              placeholder="Ask about the framework..."
              className="w-full bg-transparent p-3 text-gray-200 placeholder-gray-400 focus:outline-none"
              disabled={isLoading}
            />
            <button
              onClick={handleSendMessage}
              disabled={isLoading || !userInput.trim()}
              className="p-2 text-gray-400 rounded-full hover:bg-gray-600 disabled:text-gray-600 disabled:cursor-not-allowed"
            >
              <SendIcon className="w-6 h-6" />
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};