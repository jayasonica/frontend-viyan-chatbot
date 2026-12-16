
import { useEffect, useRef } from "react";
import { Sparkles } from "lucide-react";

import ChatHeader from "./ChatHeader";
import ChatMessage from "./ChatMessage";
import ChatInput from "./ChatInput";
import TypingIndicator from "./TypingIndicator";
import useChat from "../hooks/useChat";

const suggestions = [
    "Tell me about ViyanInfo",
    "What services do you offer?",
    "Tell me about your products",
    "How can I contact you?",
];

export default function ChatbotWidget() {
    const { messages, isLoading, sendMessage } = useChat();
    const messagesEndRef = useRef(null);

    useEffect(() => {
        messagesEndRef.current?.scrollIntoView({
            behavior: "smooth",
            block: "end",
        });
    }, [messages, isLoading]);

    return (
        <section className="chatbot-widget">
            <ChatHeader />

            <div className="chat-welcome">
                <div className="welcome-icon">
                    <Sparkles size={19} />
                </div>

                <div>
                    <h2>How can we help?</h2>
                    <p>Ask us anything about ViyanInfo.</p>
                </div>
            </div>

            <div className="chat-messages">
                {messages.map((message) => (
                    <ChatMessage
    key={message.id}
    message={message}
    onFollowUp={sendMessage}
/>
                ))}

                {messages.length === 1 && !isLoading && (
                    <div className="suggestions">
                        <p>Suggested questions</p>

                        {suggestions.map((suggestion) => (
                            <button
                                key={suggestion}
                                type="button"
                                onClick={() => sendMessage(suggestion)}
                            >
                                {suggestion}
                            </button>
                        ))}
                    </div>
                )}

                {isLoading && <TypingIndicator />}

                <div ref={messagesEndRef} />
            </div>

            <div className="chat-footer">
                <ChatInput
                    onSend={sendMessage}
                    isLoading={isLoading}
                />

                <p className="powered-text">
                    Powered by ViyanInfo AI
                </p>
            </div>
        </section>
    );
}
