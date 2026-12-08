import { useState, useRef, useEffect } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import { Card } from "@/components/ui/card";
import DashboardLayout from "@/components/layouts/DashboardLayout";
import { formatTime } from "@/lib/utils";
import { useAppTranslation } from "@/lib/app-i18n";
import { useTheme } from "@/components/ThemeProvider";
import {
  Copy,
  Clipboard,
  MessageCircle,
  LinkIcon,
  Book,
  Send,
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
    disclaimer?: string;
  };
};

export default function Chatbot() {
  const t = useAppTranslation();
  const { language } = useTheme();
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

  useEffect(() => {
    const draft = window.sessionStorage.getItem("lawmate_chat_draft");
    if (draft !== null) {
      setInput(draft);
      window.sessionStorage.removeItem("lawmate_chat_draft");
    }
  }, []);

  // Always scroll to bottom of chat
  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages]);

  useEffect(() => {
    setMessages((current) => current.map((message) => message.id === "welcome"
      ? { ...message, text: `${t("chatbot")}. ${t("chatDescription")}` }
      : message));
  }, [language]);

  // Reset copy notification
  useEffect(() => {
    if (copiedText) {
      const timer = setTimeout(() => setCopiedText(null), 2000);
      return () => clearTimeout(timer);
    }
  }, [copiedText]);

  const submitQuestion = async (question: string) => {
    const userMessage: Message = {
      id: Date.now().toString(),
      type: "user",
      text: question,
      timestamp: new Date(),
    };
    setMessages((prev) => [...prev, userMessage]);
    setIsTyping(true);
    try {
      const response = await fetch("/api/chat", {
        method: "POST",
        credentials: "include",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ question, language }),
      });
      if (!response.ok) throw new Error("Chat service unavailable");
      const payload = await response.json() as { answer: string; provider: string; acts?: string[]; sources?: { name: string; url: string }[]; relatedQuestions?: string[]; disclaimer?: string };
      const botResponse: Message = {
        id: Date.now().toString(),
        type: "bot",
        text: "",
        timestamp: new Date(),
        response: { answer: payload.answer, acts: payload.acts, sources: payload.sources, relatedQuestions: payload.relatedQuestions, disclaimer: payload.disclaimer },
      };
      setMessages((prev) => [...prev, botResponse]);
      localStorage.setItem("lawmate_last_chatbot", JSON.stringify({ question, answer: payload.answer, timestamp: new Date() }));
    } catch {
      setMessages((prev) => [...prev, { id: Date.now().toString(), type: "bot", text: "", timestamp: new Date(), response: { answer: t("chatUnavailable"), acts: [] } }]);
    } finally {
      setIsTyping(false);
    }
  };

  // Handle sending a message
  const handleSendMessage = () => {
    if (!input.trim()) return;
    const question = input.trim();
    setInput("");
    void submitQuestion(question);
  };

  // Handle pressing Enter to send
  const handleKeyPress = (e: React.KeyboardEvent) => {
    if (e.key === "Enter") {
      handleSendMessage();
    }
  };

  // Copy message text to clipboard
  const copyToClipboard = (text: string) => {
    navigator.clipboard.writeText(text);
    setCopiedText(text);
  };

  // Handle clicking on a related question
  const handleRelatedQuestion = (question: string) => {
    setInput(question);
    void submitQuestion(question);
    setInput("");
  };

  return (
    <DashboardLayout title={t("chatbot")}>
      <div className="h-[calc(100vh-160px)] flex flex-col space-y-6">
        <Card className="bg-gradient-to-r from-primary-600 to-primary-700 rounded-xl shadow-md p-6 border border-primary-500">
          <h2 className="text-xl font-bold text-white">{t("chatbot")}</h2>
          <p className="text-primary-100 opacity-90 mt-1">
            {t("chatDescription")}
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

                        {message.response.disclaimer && (
                          <p className="text-xs text-slate-500 dark:text-slate-400 border-l-2 border-amber-400 pl-3">
                            {message.response.disclaimer}
                          </p>
                        )}

                        {message.response.acts &&
                          message.response.acts.length > 0 && (
                            <div className="mt-4">
                              <div className="flex items-center text-sm font-medium text-black dark:text-slate-300 mb-2">
                                <Book className="h-4 w-4 mr-1 text-primary-500 dark:text-primary-400" />
                                <span>{t("relevantActs")}</span>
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
                                <span>{t("sources")}</span>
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
                                <span>{t("relatedQuestions")}</span>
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
                                {t("copied")}
                              </>
                            ) : (
                              <>
                                <Copy className="h-3.5 w-3.5 mr-1" />
                                {t("copy")}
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
                placeholder={t("chatPlaceholder")}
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
