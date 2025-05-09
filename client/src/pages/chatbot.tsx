import { useState, useRef, useEffect } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import { Card } from "@/components/ui/card";
import DashboardLayout from "@/components/layouts/DashboardLayout";
import { useAuth } from "@/context/AuthContext";
import { chatbotData } from "@/data/chatbotData";
import { generateInitials, formatTime } from "@/lib/utils";
import { Copy, Clipboard, MessageCircle, LinkIcon, Book, Send } from "lucide-react";

type Message = {
  id: string;
  type: "user" | "bot";
  text: string;
  timestamp: Date;
  response?: {
    answer: string;
    acts?: string[];
    relatedQuestions?: string[];
    sources?: { name: string; url: string }[];
  };
};

export default function Chatbot() {
  const { user } = useAuth();
  const [input, setInput] = useState("");
  const [messages, setMessages] = useState<Message[]>([
    {
      id: "welcome",
      type: "bot",
      text: "Hello! I'm your LawMate assistant. How can I help you with your legal questions today?",
      timestamp: new Date(),
    },
  ]);
  const [isTyping, setIsTyping] = useState(false);
  const messagesEndRef = useRef<HTMLDivElement>(null);
  
  // Always scroll to bottom of chat
  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages]);

  // Handle sending a message
  const handleSendMessage = () => {
    if (!input.trim()) return;
    
    // Add user message
    const userMessage: Message = {
      id: Date.now().toString(),
      type: "user",
      text: input,
      timestamp: new Date(),
    };
    
    setMessages((prev) => [...prev, userMessage]);
    setInput("");
    setIsTyping(true);
    
    // Simulate AI response delay (500-1500ms)
    setTimeout(() => {
      const botResponse = getBotResponse(input);
      setMessages((prev) => [...prev, botResponse]);
      setIsTyping(false);
      
      // Save last chatbot interaction to localStorage for dashboard display
      const lastChatbot = {
        question: input,
        answer: botResponse.response?.answer || "",
        timestamp: new Date(),
      };
      localStorage.setItem("lawmate_last_chatbot", JSON.stringify(lastChatbot));
    }, Math.random() * 1000 + 500);
  };

  // Handle pressing Enter to send
  const handleKeyPress = (e: React.KeyboardEvent) => {
    if (e.key === "Enter") {
      handleSendMessage();
    }
  };

  // Get bot response from the chatbot data
  const getBotResponse = (question: string): Message => {
    // First try to find an exact match
    const exactMatch = chatbotData.find(
      (item) => item.question.toLowerCase() === question.toLowerCase()
    );
    
    // If no exact match, look for keywords
    if (!exactMatch) {
      const questionLower = question.toLowerCase();
      const keywordMatch = chatbotData.find((item) => 
        item.keywords.some(keyword => questionLower.includes(keyword.toLowerCase()))
      );
      
      if (keywordMatch) {
        return {
          id: Date.now().toString(),
          type: "bot",
          text: "",
          timestamp: new Date(),
          response: keywordMatch.response,
        };
      }
    }
    
    // If exact match found, return it
    if (exactMatch) {
      return {
        id: Date.now().toString(),
        type: "bot",
        text: "",
        timestamp: new Date(),
        response: exactMatch.response,
      };
    }
    
    // Default response if no match found
    return {
      id: Date.now().toString(),
      type: "bot",
      text: "",
      timestamp: new Date(),
      response: {
        answer: "I don't have specific information on that topic yet. For the most accurate legal advice, I recommend consulting with a qualified lawyer. You can use our Lawyer Recommendations feature to find legal professionals in your area.",
        acts: ["Legal Services Authorities Act"],
        relatedQuestions: ["How do I find a lawyer?", "What questions should I ask a lawyer during consultation?"],
        sources: [{ name: "Indian Bar Association", url: "#" }],
      },
    };
  };

  // Copy message text to clipboard
  const copyToClipboard = (text: string) => {
    navigator.clipboard.writeText(text);
    // Could add a toast notification here
  };

  // Handle clicking on a related question
  const handleRelatedQuestion = (question: string) => {
    setInput(question);
    // Optional: auto-submit the question
    setTimeout(() => {
      const userMessage: Message = {
        id: Date.now().toString(),
        type: "user",
        text: question,
        timestamp: new Date(),
      };
      
      setMessages((prev) => [...prev, userMessage]);
      setIsTyping(true);
      
      setTimeout(() => {
        const botResponse = getBotResponse(question);
        setMessages((prev) => [...prev, botResponse]);
        setIsTyping(false);
      }, Math.random() * 1000 + 500);
    }, 300);
  };

  return (
    <DashboardLayout title="Legal Chatbot">
      <div className="h-[calc(100vh-160px)] flex flex-col space-y-6">
        <Card className="bg-white dark:bg-slate-800 rounded-xl shadow-sm p-6">
          <h2 className="text-xl font-bold text-slate-800 dark:text-white">Legal Chatbot</h2>
          <p className="text-slate-500 dark:text-slate-400 mt-1">Ask any legal question and get accurate advice</p>
        </Card>
        
        <div className="flex-1 bg-white dark:bg-slate-800 rounded-xl shadow-sm flex flex-col overflow-hidden">
          {/* Chat Messages Area */}
          <div className="flex-1 p-4 overflow-y-auto space-y-6">
            {messages.map((message) => (
              <div key={message.id} className={`flex flex-col ${message.type === "user" ? "items-end" : "items-start"}`}>
                <div className="flex items-start max-w-[80%]">
                  {message.type === "bot" ? (
                    <Avatar className="h-8 w-8">
                      <AvatarFallback className="bg-primary-100 dark:bg-primary-900 text-primary-700 dark:text-primary-300">
                        L
                      </AvatarFallback>
                    </Avatar>
                  ) : null}
                  
                  <div className={`${message.type === "bot" ? "ml-3 bg-slate-100 dark:bg-slate-700" : "mr-3 bg-primary-600"} rounded-lg ${message.type === "bot" ? "rounded-tl-none" : "rounded-tr-none"} p-4`}>
                    {message.text && (
                      <p className={`${message.type === "bot" ? "text-slate-800 dark:text-slate-200" : "text-white"}`}>
                        {message.text}
                      </p>
                    )}
                    
                    {message.response && (
                      <div className="space-y-3">
                        <p className="text-slate-800 dark:text-slate-200">
                          {message.response.answer}
                        </p>
                        
                        {message.response.acts && message.response.acts.length > 0 && (
                          <div className="pt-2 border-t border-slate-200 dark:border-slate-600">
                            <p className="text-sm font-medium text-slate-700 dark:text-slate-200">Relevant Acts:</p>
                            <p className="text-sm text-slate-600 dark:text-slate-300">
                              {message.response.acts.join(" | ")}
                            </p>
                          </div>
                        )}
                        
                        {message.response.relatedQuestions && message.response.relatedQuestions.length > 0 && (
                          <div className="pt-2 border-t border-slate-200 dark:border-slate-600">
                            <p className="text-sm font-medium text-slate-700 dark:text-slate-200">Related Questions:</p>
                            <div className="mt-2 space-y-2">
                              {message.response.relatedQuestions.map((question, index) => (
                                <button 
                                  key={index}
                                  onClick={() => handleRelatedQuestion(question)}
                                  className="text-sm text-primary-600 dark:text-primary-400 hover:underline block text-left"
                                >
                                  {question}
                                </button>
                              ))}
                            </div>
                          </div>
                        )}
                        
                        {message.response.sources && message.response.sources.length > 0 && (
                          <div className="pt-2 border-t border-slate-200 dark:border-slate-600">
                            <p className="text-sm font-medium text-slate-700 dark:text-slate-200">Sources:</p>
                            <div className="mt-1">
                              {message.response.sources.map((source, index) => (
                                <a 
                                  key={index}
                                  href={source.url}
                                  className="text-sm text-primary-600 dark:text-primary-400 hover:underline block"
                                >
                                  {source.name}
                                </a>
                              ))}
                            </div>
                          </div>
                        )}
                        
                        <div className="flex justify-end pt-2">
                          <Button 
                            variant="ghost" 
                            size="sm"
                            onClick={() => copyToClipboard(message.response.answer)}
                            className="text-xs text-slate-500 dark:text-slate-400 hover:text-slate-700 dark:hover:text-slate-200"
                          >
                            <Copy className="h-3 w-3 mr-1" />
                            Copy
                          </Button>
                        </div>
                      </div>
                    )}
                  </div>
                  
                  {message.type === "user" ? (
                    <Avatar className="h-8 w-8">
                      <AvatarFallback className="bg-primary-100 dark:bg-primary-900 text-primary-700 dark:text-primary-300">
                        {generateInitials(user?.name || "")}
                      </AvatarFallback>
                    </Avatar>
                  ) : null}
                </div>
                
                <span className={`text-xs text-slate-500 dark:text-slate-400 ${message.type === "user" ? "mr-12" : "ml-12"} mt-1`}>
                  {formatTime(message.timestamp)}
                </span>
              </div>
            ))}
            
            {isTyping && (
              <div className="flex items-start">
                <Avatar className="h-8 w-8">
                  <AvatarFallback className="bg-primary-100 dark:bg-primary-900 text-primary-700 dark:text-primary-300">
                    L
                  </AvatarFallback>
                </Avatar>
                <div className="ml-3 bg-slate-100 dark:bg-slate-700 rounded-lg rounded-tl-none p-4">
                  <div className="flex space-x-1">
                    <div className="h-2 w-2 bg-slate-400 dark:bg-slate-500 rounded-full animate-bounce"></div>
                    <div className="h-2 w-2 bg-slate-400 dark:bg-slate-500 rounded-full animate-bounce" style={{animationDelay: "0.2s"}}></div>
                    <div className="h-2 w-2 bg-slate-400 dark:bg-slate-500 rounded-full animate-bounce" style={{animationDelay: "0.4s"}}></div>
                  </div>
                </div>
              </div>
            )}
            
            <div ref={messagesEndRef} />
          </div>
          
          {/* Chat Input Area */}
          <div className="border-t border-slate-200 dark:border-slate-700 p-4">
            <div className="flex space-x-2">
              <Input
                type="text"
                placeholder="Type your legal question..."
                value={input}
                onChange={(e) => setInput(e.target.value)}
                onKeyDown={handleKeyPress}
                className="flex-1 p-3 border border-slate-300 dark:border-slate-600 rounded-lg bg-white dark:bg-slate-700 text-slate-800 dark:text-slate-200"
              />
              <Button 
                onClick={handleSendMessage}
                className="bg-primary-600 hover:bg-primary-700 text-white font-medium py-3 px-4 rounded-lg"
              >
                <Send className="h-5 w-5" />
              </Button>
            </div>
            <div className="mt-2 flex justify-between px-2">
              <p className="text-xs text-slate-500 dark:text-slate-400">
                Ask specific questions for better results
              </p>
              <div className="flex space-x-2">
                <Button 
                  variant="ghost" 
                  size="sm" 
                  className="text-slate-400 hover:text-slate-600 dark:hover:text-slate-300"
                  onClick={() => setMessages([
                    {
                      id: "welcome",
                      type: "bot",
                      text: "Hello! I'm your LawMate assistant. How can I help you with your legal questions today?",
                      timestamp: new Date(),
                    },
                  ])}
                >
                  <MessageCircle className="h-4 w-4" />
                </Button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </DashboardLayout>
  );
}
