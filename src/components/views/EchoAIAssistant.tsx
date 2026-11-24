import React, { useState, useRef, useEffect } from 'react';
import { ChatMessage, Monument, LanguageCode } from '../../types';
import { sendQueryToEcho } from '../../services/echoAIService';
import { MONUMENTS_DATABASE, getLocalizedMonument } from '../../data/monumentsData';
import { useTranslation } from '../../hooks/useTranslation';

interface ExtendedChatMessage extends ChatMessage {
  isError?: boolean;
  failedQuery?: string;
}

interface EchoAIAssistantProps {
  onSelectMonument: (monument: Monument) => void;
  language: LanguageCode;
  isDarkMode?: boolean;
  activeMonument?: Monument | null;
}

export const EchoAIAssistant: React.FC<EchoAIAssistantProps> = ({
  onSelectMonument,
  language,
  isDarkMode = true,
  activeMonument
}) => {
  const t = useTranslation(language);

  const [messages, setMessages] = useState<ExtendedChatMessage[]>([
    {
      id: 'msg-init',
      sender: 'echo',
      text: t['echoInitialGreeting'] || "Namaste! I am Echo, your AI heritage companion. I can answer questions about 34+ Indian monuments, royal history, architectural styles, weather conditions, local foods, and personalized travel plans. What story shall we unlock today?",
      timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
    }
  ]);

  const [inputPrompt, setInputPrompt] = useState<string>('');
  const [isTyping, setIsTyping] = useState<boolean>(false);

  const chatContainerRef = useRef<HTMLDivElement>(null);
  const messagesEndRef = useRef<HTMLDivElement>(null);
  const userHasScrolledUpRef = useRef<boolean>(false);

  const suggestedQuestions = [
    t['echoSuggested1'] || 'Tell me about the Taj Mahal marble inlay secrets',
    t['echoSuggested2'] || 'Why is the Taj Mahal historically important?',
    t['echoSuggested3'] || 'Which monuments should I visit in Rajasthan?',
    t['echoSuggested4'] || 'What are some lesser-known heritage sites in India?'
  ];

  // Auto-scroll logic: scroll to bottom only if user hasn't scrolled up manually
  const scrollToBottom = (behavior: ScrollBehavior = 'smooth') => {
    if (!userHasScrolledUpRef.current) {
      messagesEndRef.current?.scrollIntoView({ behavior });
    }
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages, isTyping]);

  const handleScroll = () => {
    if (!chatContainerRef.current) return;
    const { scrollTop, scrollHeight, clientHeight } = chatContainerRef.current;
    // If user scrolled up more than 80px from bottom, set scrolledUp to true
    const isAtBottom = scrollHeight - scrollTop - clientHeight < 80;
    userHasScrolledUpRef.current = !isAtBottom;
  };

  const handleSendMessage = async (textToSend?: string) => {
    const query = (textToSend || inputPrompt).trim();
    if (!query || isTyping) return;

    const userMsg: ExtendedChatMessage = {
      id: 'user-' + Date.now(),
      sender: 'user',
      text: query,
      timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
    };

    userHasScrolledUpRef.current = false;
    setMessages((prev) => [...prev, userMsg]);
    setInputPrompt('');
    setIsTyping(true);

    try {
      const replyMsg = await sendQueryToEcho(query, messages, language);
      setIsTyping(false);

      if (replyMsg && replyMsg.text) {
        setMessages((prev) => [...prev, replyMsg]);
      } else {
        throw new Error('Empty API response');
      }
    } catch (err) {
      setIsTyping(false);
      const errorMsg: ExtendedChatMessage = {
        id: 'err-' + Date.now(),
        sender: 'echo',
        text: t['echoErrorMsg'] || 'Sorry, Echo is having trouble connecting right now. Please try again.',
        timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
        isError: true,
        failedQuery: query
      };
      setMessages((prev) => [...prev, errorMsg]);
    }
  };

  const handleRetry = (failedQuery?: string) => {
    if (failedQuery) {
      handleSendMessage(failedQuery);
    }
  };

  return (
    <div className="max-w-4xl mx-auto space-y-5 pb-12">
      {/* Header Banner */}
      <div className={`p-5 sm:p-6 rounded-3xl border backdrop-blur-xl transition-all shadow-xl flex items-center justify-between gap-4 ${
        isDarkMode
          ? 'bg-[#2C2420]/90 border-[#C46A4A]/20 shadow-[0_10px_30px_rgba(0,0,0,0.4)] text-[#F5EDE4]'
          : 'bg-[#FAF8F4]/95 border-[#C46A4A]/20 shadow-[0_8px_25px_rgba(196,106,74,0.12)] text-[#2C2420]'
      }`}>
        <div className="flex items-center gap-4">
          {/* AI Orb */}
          <div className="relative w-12 h-12 sm:w-14 sm:h-14 rounded-full bg-[#1E1B18] border-2 border-[#7A9E7E] flex items-center justify-center shadow-[0_0_25px_rgba(122,158,126,0.35)] shrink-0">
            <span className="text-xl sm:text-2xl animate-pulse">🤖</span>
            <div className="absolute inset-0 rounded-full border border-[#C46A4A]/40 animate-spin" style={{ animationDuration: '6s' }} />
          </div>

          <div>
            <div className="flex items-center gap-2 flex-wrap">
              <h1 className="text-lg sm:text-xl font-extrabold tracking-wide">
                {t['echoTitle'] || 'ECHO AI HERITAGE COMPANION'}
              </h1>
              <span className="px-2.5 py-0.5 rounded-full bg-[#7A9E7E]/20 border border-[#7A9E7E]/40 text-[9px] font-bold text-[#7A9E7E] tracking-widest uppercase">
                {t['echoBadgeAI'] || 'GROQ AI'}
              </span>
            </div>
            <p className="text-xs opacity-70 mt-0.5 line-clamp-1">
              {t['echoSubtitle'] || 'Ask anything about Indian monuments, dynasties, architecture, local food, or travel tips!'}
            </p>
          </div>
        </div>
      </div>

      {/* Active Monument Context Banner (if available) */}
      {activeMonument && (
        <div className="p-3.5 rounded-2xl bg-gradient-to-r from-[#C46A4A]/15 via-[#C46A4A]/10 to-transparent border border-[#C46A4A]/30 flex items-center justify-between gap-3 text-xs">
          <div className="flex items-center gap-2 text-[#C46A4A] font-semibold">
            <span>📍</span>
            <span>
              {t['echoContextBadge'] || 'Currently Exploring'}: <strong className="underline">{activeMonument.name}</strong> ({activeMonument.state})
            </span>
          </div>
          <button
            onClick={() => handleSendMessage(`Tell me about the history, architecture, and cultural importance of ${activeMonument.name}`)}
            className="px-3 py-1 rounded-xl bg-[#C46A4A] text-white font-bold text-[10px] uppercase hover:bg-[#B85838] transition-colors cursor-pointer shrink-0"
          >
            {t['askEchoBtn'] || 'Ask Echo →'}
          </button>
        </div>
      )}

      {/* Suggested Questions Carousel */}
      <div className="flex gap-2 overflow-x-auto pb-1 scrollbar-none">
        {suggestedQuestions.map((q, idx) => (
          <button
            key={idx}
            onClick={() => handleSendMessage(q)}
            className={`px-3.5 py-2 rounded-xl text-xs whitespace-nowrap border transition-all duration-280 cursor-pointer shadow-sm ${
              isDarkMode
                ? 'bg-[#2C2420]/80 border-[#C46A4A]/15 text-[#F5EDE4]/80 hover:bg-[#C46A4A] hover:text-white hover:border-[#C46A4A]'
                : 'bg-white border-[#C46A4A]/15 text-[#2C2420]/80 hover:bg-[#C46A4A] hover:text-white hover:border-[#C46A4A]'
            }`}
          >
            💡 {q}
          </button>
        ))}
      </div>

      {/* Chat Messages Panel */}
      <div
        ref={chatContainerRef}
        onScroll={handleScroll}
        aria-label="Chat messages"
        className={`rounded-3xl border p-4 sm:p-6 min-h-[400px] max-h-[500px] sm:max-h-[560px] overflow-y-auto space-y-4 transition-all ${
          isDarkMode
            ? 'bg-[#1E1B18]/90 border-[#C46A4A]/20 shadow-[0_15px_40px_rgba(0,0,0,0.4)] text-[#F5EDE4]'
            : 'bg-[#FAF8F4] border-[#C46A4A]/15 shadow-[0_10px_30px_rgba(196,106,74,0.08)] text-[#2C2420]'
        }`}
      >
        {messages.map((msg) => {
          const isEcho = msg.sender === 'echo';
          const suggestedMonu = msg.monumentSuggestion
            ? (() => {
                const raw = MONUMENTS_DATABASE.find((m) => m.id === msg.monumentSuggestion);
                return raw ? getLocalizedMonument(raw, language) : null;
              })()
            : null;

          return (
            <div
              key={msg.id}
              className={`flex gap-3 ${isEcho ? 'justify-start' : 'justify-end'} animate-fade-in`}
            >
              {isEcho && (
                <div className="w-8 h-8 rounded-full bg-[#2C2420] border border-[#7A9E7E] flex items-center justify-center text-sm shrink-0 shadow-inner">
                  🤖
                </div>
              )}

              <div className={`max-w-[85%] sm:max-w-[78%] space-y-2 ${isEcho ? 'items-start' : 'items-end'}`}>
                {/* Bubble Container */}
                <div
                  className={`p-4 rounded-2xl text-xs sm:text-sm leading-relaxed break-words whitespace-pre-wrap ${
                    msg.isError
                      ? 'bg-amber-900/30 border border-amber-500/40 text-amber-200 rounded-tl-none'
                      : isEcho
                      ? isDarkMode
                        ? 'bg-[#2C2420] border border-[#C46A4A]/20 text-[#F5EDE4] rounded-tl-none shadow-sm'
                        : 'bg-white border border-[#C46A4A]/15 text-[#2C2420] rounded-tl-none shadow-sm'
                      : 'bg-gradient-to-r from-[#C46A4A] to-[#D4845E] text-white font-medium rounded-tr-none shadow-md'
                  }`}
                >
                  {msg.text}

                  {/* Retry option for error states */}
                  {msg.isError && (
                    <div className="mt-3 pt-2 border-t border-amber-500/20 flex justify-end">
                      <button
                        onClick={() => handleRetry(msg.failedQuery)}
                        className="px-3 py-1 rounded-lg bg-amber-500/20 hover:bg-amber-500/30 border border-amber-500/40 text-amber-200 text-xs font-bold transition-colors cursor-pointer"
                      >
                        {t['echoRetryBtn'] || '🔄 RETRY'}
                      </button>
                    </div>
                  )}
                </div>

                {/* Monument Suggestion Card Link */}
                {suggestedMonu && (
                  <div className={`p-3 rounded-2xl border flex items-center justify-between gap-3 text-xs shadow-sm ${
                    isDarkMode
                      ? 'bg-[#2C2420] border-[#7A9E7E]/40 text-[#F5EDE4]'
                      : 'bg-white border-[#7A9E7E]/40 text-[#2C2420]'
                  }`}>
                    <div className="flex items-center gap-2 truncate">
                      <span>🏛️</span>
                      <span className="font-bold truncate">{suggestedMonu.name}</span>
                    </div>
                    <button
                      onClick={() => onSelectMonument(suggestedMonu)}
                      className="px-3 py-1 rounded-lg bg-[#7A9E7E] text-[#1E1B18] text-[10px] font-bold hover:bg-[#8FB393] cursor-pointer transition-colors shrink-0"
                    >
                      {t['viewMonumentBtn'] || 'VIEW MONUMENT →'}
                    </button>
                  </div>
                )}

                <div className={`text-[9px] px-1 opacity-40 ${isEcho ? 'text-left' : 'text-right'}`}>
                  {msg.timestamp}
                </div>
              </div>
            </div>
          );
        })}

        {/* Typing Indicator */}
        {isTyping && (
          <div className="flex gap-3 items-center text-xs text-[#7A9E7E] p-2 animate-pulse">
            <div className="w-8 h-8 rounded-full bg-[#2C2420] border border-[#7A9E7E] flex items-center justify-center text-sm shrink-0">
              🤖
            </div>
            <div className="flex items-center gap-1.5 bg-[#7A9E7E]/10 border border-[#7A9E7E]/20 px-3 py-2 rounded-2xl rounded-tl-none">
              <span className="w-1.5 h-1.5 rounded-full bg-[#7A9E7E] animate-bounce" style={{ animationDelay: '0ms' }} />
              <span className="w-1.5 h-1.5 rounded-full bg-[#7A9E7E] animate-bounce" style={{ animationDelay: '150ms' }} />
              <span className="w-1.5 h-1.5 rounded-full bg-[#7A9E7E] animate-bounce" style={{ animationDelay: '300ms' }} />
              <span className="ml-1.5 font-medium">{t['echoTyping'] || 'Echo is exploring ancient chronicles...'}</span>
            </div>
          </div>
        )}

        <div ref={messagesEndRef} />
      </div>

      {/* Input Form */}
      <form
        onSubmit={(e) => {
          e.preventDefault();
          handleSendMessage();
        }}
        className="flex gap-2.5"
      >
        <input
          type="text"
          value={inputPrompt}
          onChange={(e) => setInputPrompt(e.target.value)}
          placeholder={t['askPlaceholder'] || 'Type your question about Indian monuments, history, food...'}
          aria-label={t['askPlaceholder'] || 'Type your question about Indian heritage'}
          disabled={isTyping}
          className={`flex-1 px-5 py-3.5 rounded-full border text-sm transition-all duration-280 shadow-sm focus:outline-none focus:ring-2 focus:ring-[#C46A4A] ${
            isDarkMode
              ? 'bg-[#1E1B18] border-[#C46A4A]/25 text-[#F5EDE4] placeholder-[#F5EDE4]/35'
              : 'bg-white border-[#C46A4A]/25 text-[#2C2420] placeholder-[#2C2420]/40'
          }`}
        />
        <button
          type="submit"
          aria-label={t['sendBtn'] || 'SEND'}
          disabled={!inputPrompt.trim() || isTyping}
          className="er-pill-btn disabled:opacity-40 disabled:cursor-not-allowed cursor-pointer shrink-0"
        >
          {isTyping ? '...' : (t['sendBtn'] || 'SEND')}
        </button>
      </form>
    </div>
  );
};

export default EchoAIAssistant;
