import { useEffect, useRef, useState } from "react";
import {
  Bot,
  Send,
  Plus,
  Trash2,
  MessageSquare,
  Sparkles,
  User,
  Clock,
  ChevronLeft,
  Menu,
  X,
  Copy,
  Check,
  FileText,
  Briefcase,
  BrainCircuit,
  BookOpen,
} from "lucide-react";

import toast from "react-hot-toast";
import clsx from "clsx";

import { chatApi } from "../api/client";

const SUGGESTED_PROMPTS = [
  {
    icon: FileText,
    title: "Improve my resume",
    prompt:
        "How can I improve my resume for a Java Backend Developer role?",
  },
  {
    icon: Briefcase,
    title: "Find my skill gaps",
    prompt:
        "What skills should I learn to become a stronger Java Backend Developer?",
  },
  {
    icon: BrainCircuit,
    title: "Prepare for interviews",
    prompt:
        "Give me a Java Spring Boot interview preparation strategy.",
  },
  {
    icon: BookOpen,
    title: "Create a learning plan",
    prompt:
        "Create a 30-day learning plan for becoming job-ready as a backend developer.",
  },
];

function formatTime(timestamp) {
  if (!timestamp) return "";

  try {
    return new Intl.DateTimeFormat("en-IN", {
      hour: "numeric",
      minute: "2-digit",
    }).format(new Date(timestamp));
  } catch {
    return "";
  }
}

function ConversationItem({
                            conversation,
                            active,
                            onClick,
                            onDelete,
                          }) {
  return (
      <div
          className={clsx(
              "group flex items-center gap-2 rounded-xl transition-all",
              active
                  ? "bg-brand-500/10 border border-brand-500/20"
                  : "hover:bg-navy-700 border border-transparent"
          )}
      >
        <button
            onClick={onClick}
            className="flex-1 min-w-0 text-left px-3 py-3"
        >
          <div className="flex items-center gap-2">
            <MessageSquare
                size={14}
                className={
                  active
                      ? "text-brand-400 flex-shrink-0"
                      : "text-slate-600 flex-shrink-0"
                }
            />

            <p
                className={clsx(
                    "text-sm truncate",
                    active
                        ? "text-white font-medium"
                        : "text-slate-400"
                )}
            >
              {conversation.title || "New conversation"}
            </p>
          </div>

          {conversation.updatedAt && (
              <p className="text-[10px] text-slate-600 mt-1 ml-5">
                {formatTime(conversation.updatedAt)}
              </p>
          )}
        </button>

        <button
            onClick={(event) => {
              event.stopPropagation();
              onDelete();
            }}
            className="opacity-0 group-hover:opacity-100 p-2 mr-1 text-slate-600 hover:text-red-400 transition-all"
            title="Delete conversation"
        >
          <Trash2 size={14} />
        </button>
      </div>
  );
}

function MessageBubble({ message }) {
  const [copied, setCopied] = useState(false);

  const isUser = message.role === "user";

  const copyMessage = async () => {
    try {
      await navigator.clipboard.writeText(message.content);
      setCopied(true);

      setTimeout(() => {
        setCopied(false);
      }, 1500);
    } catch {
      toast.error("Could not copy message");
    }
  };

  return (
      <div
          className={clsx(
              "flex gap-3 mb-6",
              isUser ? "justify-end" : "justify-start"
          )}
      >
        {!isUser && (
            <div className="w-9 h-9 rounded-xl bg-gradient-to-br from-brand-500 to-ai-500 flex items-center justify-center flex-shrink-0 shadow-lg shadow-brand-500/10">
              <Bot size={17} className="text-white" />
            </div>
        )}

        <div
            className={clsx(
                "max-w-[85%] lg:max-w-[75%]",
                isUser ? "items-end" : "items-start"
            )}
        >
          <div
              className={clsx(
                  "rounded-2xl px-4 py-3",
                  isUser
                      ? "bg-brand-500 text-white rounded-br-md"
                      : "bg-navy-800 border border-navy-600 text-slate-200 rounded-bl-md"
              )}
          >
            <p className="text-sm leading-6 whitespace-pre-wrap">
              {message.content}
            </p>
          </div>

          <div
              className={clsx(
                  "flex items-center gap-2 mt-1.5",
                  isUser ? "justify-end" : "justify-start"
              )}
          >
          <span className="text-[10px] text-slate-600">
            {formatTime(message.timestamp)}
          </span>

            {!isUser && (
                <button
                    onClick={copyMessage}
                    className="text-slate-600 hover:text-slate-400 transition-colors"
                    title="Copy"
                >
                  {copied ? (
                      <Check size={12} />
                  ) : (
                      <Copy size={12} />
                  )}
                </button>
            )}
          </div>

          {!isUser &&
              message.sources &&
              message.sources.length > 0 && (
                  <div className="mt-3">
                    <p className="text-[10px] uppercase tracking-wider text-slate-600 mb-2">
                      Sources
                    </p>

                    <div className="flex flex-wrap gap-2">
                      {message.sources.map((source, index) => (
                          <span
                              key={index}
                              className="text-xs px-2.5 py-1 rounded-lg bg-navy-800 border border-navy-700 text-slate-500"
                          >
                    {source}
                  </span>
                      ))}
                    </div>
                  </div>
              )}
        </div>

        {isUser && (
            <div className="w-9 h-9 rounded-xl bg-navy-700 border border-navy-600 flex items-center justify-center flex-shrink-0">
              <User size={16} className="text-slate-300" />
            </div>
        )}
      </div>
  );
}

function TypingIndicator() {
  return (
      <div className="flex items-start gap-3 mb-6">
        <div className="w-9 h-9 rounded-xl bg-gradient-to-br from-brand-500 to-ai-500 flex items-center justify-center flex-shrink-0">
          <Bot size={17} className="text-white" />
        </div>

        <div className="bg-navy-800 border border-navy-600 rounded-2xl rounded-bl-md px-5 py-4">
          <div className="flex items-center gap-1.5">
            <span className="w-1.5 h-1.5 rounded-full bg-slate-500 animate-bounce" />
            <span
                className="w-1.5 h-1.5 rounded-full bg-slate-500 animate-bounce"
                style={{ animationDelay: "150ms" }}
            />
            <span
                className="w-1.5 h-1.5 rounded-full bg-slate-500 animate-bounce"
                style={{ animationDelay: "300ms" }}
            />
          </div>
        </div>
      </div>
  );
}

export default function CareerChat() {
  const [conversations, setConversations] = useState([]);
  const [activeConversationId, setActiveConversationId] =
      useState(null);

  const [messages, setMessages] = useState([]);

  const [input, setInput] = useState("");
  const [sending, setSending] = useState(false);

  const [sidebarOpen, setSidebarOpen] = useState(true);

  const messagesEndRef = useRef(null);
  const textareaRef = useRef(null);

  /* ============================================================
     LOAD CONVERSATIONS
  ============================================================ */

  useEffect(() => {
    const load = async () => {
      try {
        const data = await chatApi.getConversations();

        setConversations(data || []);
      } catch (error) {
        console.error(
            "Failed to load conversations:",
            error
        );
      }
    };

    load();
  }, []);

  /* ============================================================
     AUTO SCROLL
  ============================================================ */

  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({
      behavior: "smooth",
    });
  }, [messages, sending]);

  /* ============================================================
     LOAD HISTORY
  ============================================================ */

  const openConversation = async (conversationId) => {
    try {
      setActiveConversationId(conversationId);

      const data =
          await chatApi.getHistory(conversationId);

      setMessages(data?.messages || []);

      setSidebarOpen(false);
    } catch (error) {
      console.error(
          "Failed to load conversation:",
          error
      );

      toast.error(
          "Could not load conversation."
      );
    }
  };

  /* ============================================================
     NEW CHAT
  ============================================================ */

  const newChat = () => {
    setActiveConversationId(null);
    setMessages([]);
    setInput("");

    if (window.innerWidth < 1024) {
      setSidebarOpen(false);
    }

    setTimeout(() => {
      textareaRef.current?.focus();
    }, 100);
  };

  /* ============================================================
     DELETE CHAT
  ============================================================ */

  const deleteConversation = async (
      conversationId
  ) => {
    try {
      await chatApi.deleteConversation(
          conversationId
      );

      const updated =
          conversations.filter(
              (conversation) =>
                  conversation.id !== conversationId
          );

      setConversations(updated);

      if (
          activeConversationId ===
          conversationId
      ) {
        setActiveConversationId(null);
        setMessages([]);
      }

      toast.success("Conversation deleted");
    } catch (error) {
      console.error(
          "Failed to delete conversation:",
          error
      );

      toast.error(
          "Could not delete conversation."
      );
    }
  };

  /* ============================================================
     SEND MESSAGE
  ============================================================ */

  const sendMessage = async (customMessage) => {
    const message =
        customMessage?.trim() ||
        input.trim();

    if (!message || sending) return;

    setInput("");
    setSending(true);

    const temporaryUserMessage = {
      id: `temp-${Date.now()}`,
      role: "user",
      content: message,
      timestamp: new Date().toISOString(),
    };

    setMessages((previous) => [
      ...previous,
      temporaryUserMessage,
    ]);

    try {
      const response =
          await chatApi.sendMessage({
            message,
            conversationId:
            activeConversationId,
          });

      if (response?.conversationId) {
        setActiveConversationId(
            response.conversationId
        );
      }

      const history =
          await chatApi.getHistory(
              response.conversationId
          );

      setMessages(history?.messages || []);

      const updatedConversations =
          await chatApi.getConversations();

      setConversations(
          updatedConversations || []
      );
    } catch (error) {
      console.error(
          "Failed to send message:",
          error
      );

      toast.error(
          "Failed to send message."
      );

      setMessages((previous) =>
          previous.filter(
              (messageItem) =>
                  messageItem.id !==
                  temporaryUserMessage.id
          )
      );
    } finally {
      setSending(false);

      setTimeout(() => {
        textareaRef.current?.focus();
      }, 50);
    }
  };

  /* ============================================================
     KEYBOARD
  ============================================================ */

  const handleKeyDown = (event) => {
    if (event.key === "Enter" && !event.shiftKey) {
      event.preventDefault();
      sendMessage();
    }
  };

  /* ============================================================
     EMPTY STATE
  ============================================================ */

  const showWelcome =
      messages.length === 0;

  return (
      <div className="h-full flex bg-navy-900 overflow-hidden">

        {/* ========================================================
          SIDEBAR
      ======================================================== */}

        <aside
            className={clsx(
                "absolute lg:relative z-30 h-full w-72 bg-navy-800 border-r border-navy-600 flex flex-col transition-transform duration-300",
                sidebarOpen
                    ? "translate-x-0"
                    : "-translate-x-full lg:-translate-x-0"
            )}
        >
          {/* Sidebar Header */}

          <div className="p-4 border-b border-navy-600">

            <button
                onClick={newChat}
                className="w-full btn-primary flex items-center justify-center gap-2"
            >
              <Plus size={16} />
              New Chat
            </button>

          </div>

          {/* Conversations */}

          <div className="flex-1 overflow-y-auto p-3">

            <p className="text-[10px] uppercase tracking-widest font-semibold text-slate-600 px-3 mb-3">
              Conversations
            </p>

            {conversations.length === 0 ? (
                <div className="text-center px-4 py-10">

                  <MessageSquare
                      size={25}
                      className="text-slate-700 mx-auto"
                  />

                  <p className="text-xs text-slate-600 mt-3">
                    Your conversations will appear here.
                  </p>

                </div>
            ) : (
                <div className="space-y-1">

                  {conversations.map(
                      (conversation) => (
                          <ConversationItem
                              key={conversation.id}
                              conversation={conversation}
                              active={
                                  activeConversationId ===
                                  conversation.id
                              }
                              onClick={() =>
                                  openConversation(
                                      conversation.id
                                  )
                              }
                              onDelete={() =>
                                  deleteConversation(
                                      conversation.id
                                  )
                              }
                          />
                      )
                  )}

                </div>
            )}

          </div>

          {/* AI Status */}

          <div className="p-3 border-t border-navy-600">

            <div className="flex items-center gap-3 p-3 rounded-xl bg-navy-900/60 border border-navy-700">

              <div className="relative">
                <div className="w-8 h-8 rounded-lg bg-brand-500/10 flex items-center justify-center">
                  <Sparkles
                      size={15}
                      className="text-brand-400"
                  />
                </div>

                <span className="absolute -right-0.5 -bottom-0.5 w-2.5 h-2.5 bg-emerald-400 rounded-full border-2 border-navy-800" />
              </div>

              <div>
                <p className="text-xs font-medium text-white">
                  Career Assistant
                </p>

                <p className="text-[10px] text-emerald-400">
                  Ready to help
                </p>
              </div>

            </div>

          </div>
        </aside>

        {/* ========================================================
          MOBILE OVERLAY
      ======================================================== */}

        {sidebarOpen && (
            <div
                className="fixed inset-0 bg-black/60 z-20 lg:hidden"
                onClick={() =>
                    setSidebarOpen(false)
                }
            />
        )}

        {/* ========================================================
          MAIN
      ======================================================== */}

        <section className="flex-1 min-w-0 flex flex-col">

          {/* Header */}

          <header className="h-16 flex items-center gap-3 px-4 sm:px-6 border-b border-navy-600 bg-navy-900/90 backdrop-blur">

            <button
                onClick={() =>
                    setSidebarOpen((value) => !value)
                }
                className="lg:hidden p-2 text-slate-400 hover:text-white"
            >
              {sidebarOpen ? (
                  <X size={20} />
              ) : (
                  <Menu size={20} />
              )}
            </button>

            <div className="w-9 h-9 rounded-xl bg-brand-500/10 border border-brand-500/20 flex items-center justify-center">
              <Bot
                  size={18}
                  className="text-brand-400"
              />
            </div>

            <div className="min-w-0">
              <h1 className="text-sm font-semibold text-white">
                Career AI Assistant
              </h1>

              <p className="text-[11px] text-slate-500">
                Your personal career copilot
              </p>
            </div>

            <div className="ml-auto flex items-center gap-2 text-[11px] text-slate-500">
              <span className="w-2 h-2 rounded-full bg-emerald-400" />
              Ready
            </div>

          </header>

          {/* ======================================================
            MESSAGES
        ====================================================== */}

          <div className="flex-1 overflow-y-auto">

            <div className="max-w-4xl mx-auto px-4 sm:px-6 py-8">

              {showWelcome ? (
                  <div className="min-h-full flex flex-col justify-center">

                    {/* Hero */}

                    <div className="text-center mb-10">

                      <div className="w-16 h-16 rounded-2xl bg-gradient-to-br from-brand-500/20 to-ai-500/20 border border-brand-500/20 flex items-center justify-center mx-auto">
                        <Sparkles
                            size={28}
                            className="text-brand-400"
                        />
                      </div>

                      <h2 className="text-2xl sm:text-3xl font-bold text-white mt-5">
                        How can I help your career?
                      </h2>

                      <p className="text-sm text-slate-500 max-w-lg mx-auto mt-3">
                        Get guidance on resumes, job
                        matching, interviews, learning
                        plans, and backend development.
                      </p>

                    </div>

                    {/* Suggestions */}

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">

                      {SUGGESTED_PROMPTS.map(
                          ({
                             icon: Icon,
                             title,
                             prompt,
                           }) => (
                              <button
                                  key={title}
                                  onClick={() =>
                                      sendMessage(prompt)
                                  }
                                  className="text-left p-4 rounded-xl border border-navy-600 bg-navy-800/60 hover:bg-navy-700 hover:border-brand-500/30 transition-all group"
                              >

                                <div className="flex items-start gap-3">

                                  <div className="w-9 h-9 rounded-lg bg-brand-500/10 flex items-center justify-center flex-shrink-0">
                                    <Icon
                                        size={17}
                                        className="text-brand-400"
                                    />
                                  </div>

                                  <div>
                                    <p className="text-sm font-medium text-white group-hover:text-brand-400 transition-colors">
                                      {title}
                                    </p>

                                    <p className="text-xs text-slate-500 mt-1 leading-5">
                                      {prompt}
                                    </p>
                                  </div>

                                </div>

                              </button>
                          )
                      )}

                    </div>

                    {/* Context */}

                    <div className="flex items-center justify-center gap-2 mt-8 text-[11px] text-slate-600">
                      <Clock size={12} />
                      Ask anything about your career
                    </div>

                  </div>
              ) : (
                  <>
                    {messages.map((message) => (
                        <MessageBubble
                            key={message.id}
                            message={message}
                        />
                    ))}

                    {sending && (
                        <TypingIndicator />
                    )}

                    <div ref={messagesEndRef} />
                  </>
              )}

            </div>

          </div>

          {/* ======================================================
            INPUT
        ====================================================== */}

          <div className="border-t border-navy-600 bg-navy-900 p-4">

            <div className="max-w-4xl mx-auto">

              <div className="relative bg-navy-800 border border-navy-600 focus-within:border-brand-500/50 rounded-2xl transition-colors">

              <textarea
                  ref={textareaRef}
                  value={input}
                  onChange={(event) =>
                      setInput(event.target.value)
                  }
                  onKeyDown={handleKeyDown}
                  disabled={sending}
                  rows={1}
                  placeholder="Ask about your career..."
                  className="w-full bg-transparent text-sm text-white placeholder:text-slate-600 resize-none outline-none px-4 py-4 pr-14 max-h-32"
              />

                <button
                    onClick={() => sendMessage()}
                    disabled={
                        !input.trim() || sending
                    }
                    className={clsx(
                        "absolute right-2 bottom-2 w-9 h-9 rounded-xl flex items-center justify-center transition-all",
                        input.trim() && !sending
                            ? "bg-brand-500 text-white hover:bg-brand-400"
                            : "bg-navy-700 text-slate-600 cursor-not-allowed"
                    )}
                >
                  <Send size={16} />
                </button>

              </div>

              <div className="flex items-center justify-between mt-2 px-1">

                <p className="text-[10px] text-slate-600">
                  Enter to send · Shift + Enter for new line
                </p>

                <p className="text-[10px] text-slate-600">
                  AI Career Assistant
                </p>

              </div>

            </div>

          </div>

        </section>

      </div>
  );
}