
import { useState } from "react";
import { Send } from "lucide-react";

export default function ChatInput({ onSend, isLoading }) {
    const [message, setMessage] = useState("");

    const handleSubmit = (event) => {
        event.preventDefault();

        const value = message.trim();

        if (!value || isLoading) return;

        onSend(value);
        setMessage("");
    };

    return (
        <form className="chat-input-form" onSubmit={handleSubmit}>
            <input
                type="text"
                value={message}
                onChange={(event) => setMessage(event.target.value)}
                placeholder="Type your message..."
                disabled={isLoading}
                aria-label="Your message"
            />

            <button
                type="submit"
                disabled={!message.trim() || isLoading}
                aria-label="Send message"
            >
                <Send size={18} />
            </button>
        </form>
    );
}
