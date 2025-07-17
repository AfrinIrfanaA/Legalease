import { useState, useRef, useEffect } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import { Card } from "@/components/ui/card";
import DashboardLayout from "@/components/layouts/DashboardLayout";
import { useAuth } from "@/context/AuthContext";
import { chatbotData } from "@/data/chatbotData";
import { generateInitials, formatTime } from "@/lib/utils";
import {
  Copy,
  Clipboard,
  MessageCircle,
  LinkIcon,
  Book,
  Send,
  ThumbsUp,
  ExternalLink,
} from "lucide-react";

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
  const [copiedText, setCopiedText] = useState<string | null>(null);
  const messagesEndRef = useRef<HTMLDivElement>(null);

  // Always scroll to bottom of chat
  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages]);

  // Reset copy notification
  useEffect(() => {
    if (copiedText) {
      const timer = setTimeout(() => setCopiedText(null), 2000);
      return () => clearTimeout(timer);
    }
  }, [copiedText]);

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
        item.keywords.some((keyword) =>
          questionLower.includes(keyword.toLowerCase())
        )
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
        answer:
          "I don't have specific information on that topic yet. For the most accurate legal advice, I recommend consulting with a qualified lawyer. You can use our Lawyer Recommendations feature to find legal professionals in your area.",
        acts: ["Legal Services Authorities Act"],
        relatedQuestions: [
          "How do I find a lawyer?",
          "What questions should I ask a lawyer during consultation?",
        ],
        sources: [{ name: "Indian Bar Association", url: "#" }],
      },
    };
  };

  // Copy message text to clipboard
  const copyToClipboard = (text: string) => {
    navigator.clipboard.writeText(text);
    setCopiedText(text);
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
        <Card className="bg-gradient-to-r from-primary-600 to-primary-700 rounded-xl shadow-md p-6 border border-primary-500">
          <h2 className="text-xl font-bold text-white">Legal Chatbot</h2>
          <p className="text-primary-100 opacity-90 mt-1">
            Ask any legal question and get accurate advice based on Indian law
          </p>
        </Card>

        <div className="flex-1 bg-gradient-to-b from-white to-slate-50 dark:from-slate-800 dark:to-slate-800/70 rounded-xl shadow-sm flex flex-col overflow-hidden border border-slate-200 dark:border-slate-700">
          {/* Chat Messages Area */}
          <div className="flex-1 p-4 overflow-y-auto space-y-6 scrollbar-thin scrollbar-thumb-slate-200 dark:scrollbar-thumb-slate-700">
            {messages.map((message) => (
              <div
                key={message.id}
                className={`flex flex-col ${
                  message.type === "user" ? "items-end" : "items-start"
                }`}
              >
                <div className="flex items-start max-w-[80%]">
                  {message.type === "bot" ? (
                    <Avatar className="h-9 w-9 border-2 border-primary-100 dark:border-primary-900">
                      <AvatarFallback className="bg-gradient-to-br from-primary-500 to-primary-600 text-white font-medium">
                        L
                      </AvatarFallback>
                    </Avatar>
                  ) : null}

                  <div
                    className={`${
                      message.type === "bot"
                        ? "ml-3 bg-white dark:bg-slate-700 shadow-sm border border-slate-200 dark:border-slate-600"
                        : "mr-3 bg-gradient-to-r from-primary-600 to-primary-500 text-white shadow-md"
                    } rounded-2xl ${
                      message.type === "bot"
                        ? "rounded-tl-none"
                        : "rounded-tr-none"
                    } p-4`}
                  >
                    {message.type === "bot" && message.response ? (
                      <div className="space-y-4">
                        <div className="prose prose-slate dark:prose-invert prose-sm">
                          <p className="whitespace-pre-line text-black dark:text-white">
                            {message.response.answer}
                          </p>
                        </div>

                        {message.response.acts &&
                          message.response.acts.length > 0 && (
                            <div className="mt-4">
                              <div className="flex items-center text-sm font-medium text-black dark:text-slate-300 mb-2">
                                <Book className="h-4 w-4 mr-1 text-primary-500 dark:text-primary-400" />
                                <span>Relevant Acts</span>
                              </div>
                              <div className="flex flex-wrap gap-2">
                                {message.response.acts.map((act, index) => (
                                  <span
                                    key={index}
                                    className="inline-block px-3 py-1 text-xs font-medium bg-primary-50 dark:bg-primary-900/30 text-black dark:text-primary-300 rounded-full"
                                  >
                                    {act}
                                  </span>
                                ))}
                              </div>
                            </div>
                          )}

                        {message.response.sources &&
                          message.response.sources.length > 0 && (
                            <div className="mt-4">
                              <div className="flex items-center text-sm font-medium text-black dark:text-slate-300 mb-2">
                                <LinkIcon className="h-4 w-4 mr-1 text-primary-500 dark:text-primary-400" />
                                <span>Sources</span>
                              </div>
                              <div className="space-y-1">
                                {message.response.sources.map(
                                  (source, index) => (
                                    <a
                                      key={index}
                                      href={source.url}
                                      target="_blank"
                                      rel="noopener noreferrer"
                                      className="flex items-center text-xs text-black dark:text-primary-400 hover:underline"
                                    >
                                      <ExternalLink className="h-3 w-3 mr-1" />
                                      {source.name}
                                    </a>
                                  )
                                )}
                              </div>
                            </div>
                          )}

                        {message.response.relatedQuestions &&
                          message.response.relatedQuestions.length > 0 && (
                            <div className="mt-4">
                              <div className="flex items-center text-sm font-medium text-black dark:text-slate-300 mb-2">
                                <MessageCircle className="h-4 w-4 mr-1 text-primary-500 dark:text-primary-400" />
                                <span>Related Questions</span>
                              </div>
                              <div className="space-y-1">
                                {message.response.relatedQuestions.map(
                                  (question, index) => (
                                    <button
                                      key={index}
                                      onClick={() =>
                                        handleRelatedQuestion(question)
                                      }
                                      className="block w-full text-left text-xs py-1.5 px-3 rounded-md bg-slate-100 dark:bg-slate-600 text-black dark:text-slate-200 hover:bg-slate-200 dark:hover:bg-slate-500 transition-colors"
                                    >
                                      {question}
                                    </button>
                                  )
                                )}
                              </div>
                            </div>
                          )}

                        <div className="flex justify-between items-center mt-4 pt-2 border-t border-slate-100 dark:border-slate-600">
                          <span className="text-xs text-black dark:text-slate-500">
                            {formatTime(message.timestamp)}
                          </span>
                          <button
                            onClick={() =>
                              message.response &&
                              copyToClipboard(message.response.answer)
                            }
                            className="flex items-center text-xs text-black dark:text-slate-400 hover:text-primary-600 dark:hover:text-primary-400 transition-colors"
                          >
                            {copiedText === (message.response?.answer || "") ? (
                              <>
                                <Clipboard className="h-3.5 w-3.5 mr-1" />
                                Copied!
                              </>
                            ) : (
                              <>
                                <Copy className="h-3.5 w-3.5 mr-1" />
                                Copy
                              </>
                            )}
                          </button>
                        </div>
                      </div>
                    ) : (
                      <p className="text-black dark:text-white">
                        {message.text}
                      </p>
                    )}
                  </div>
                </div>

                <div className="mx-12 mt-1">
                  {message.type === "user" && (
                    <span className="text-xs text-black dark:text-slate-500">
                      {formatTime(message.timestamp)}
                    </span>
                  )}
                </div>
              </div>
            ))}

            {isTyping && (
              <div className="flex items-start">
                <Avatar className="h-9 w-9 border-2 border-primary-100 dark:border-primary-900">
                  <AvatarFallback className="bg-gradient-to-br from-primary-500 to-primary-600 text-white font-medium">
                    L
                  </AvatarFallback>
                </Avatar>

                <div className="ml-3 bg-white dark:bg-slate-700 shadow-sm border border-slate-200 dark:border-slate-600 rounded-2xl rounded-tl-none p-3">
                  <div className="flex space-x-1">
                    <div className="w-2 h-2 rounded-full bg-slate-300 dark:bg-slate-500 animate-bounce"></div>
                    <div className="w-2 h-2 rounded-full bg-slate-300 dark:bg-slate-500 animate-bounce [animation-delay:0.2s]"></div>
                    <div className="w-2 h-2 rounded-full bg-slate-300 dark:bg-slate-500 animate-bounce [animation-delay:0.4s]"></div>
                  </div>
                </div>
              </div>
            )}

            <div ref={messagesEndRef} />
          </div>

          {/* Chat Input Area */}
          <div className="p-4 border-t border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-800">
            <div className="flex space-x-2">
              <Input
                value={input}
                onChange={(e) => setInput(e.target.value)}
                onKeyPress={handleKeyPress}
                placeholder="Type your legal query here..."
                className="flex-1 bg-slate-50 dark:bg-slate-700 border-slate-200 dark:border-slate-600 text-black dark:text-white placeholder:text-slate-500"
              />
              <Button
                onClick={handleSendMessage}
                size="icon"
                className="bg-primary-600 hover:bg-primary-700 text-white rounded-full w-10 h-10 flex-shrink-0"
              >
                <Send className="h-5 w-5" />
              </Button>
            </div>
          </div>
        </div>
      </div>
    </DashboardLayout>
  );
}
