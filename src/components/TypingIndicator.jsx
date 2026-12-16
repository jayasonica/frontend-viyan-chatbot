
import { Bot } from "lucide-react";

export default function TypingIndicator() {
    return (
        <div className="message-row assistant-row">
            <div className="message-avatar">
                <Bot size={17} />
            </div>

            <div className="typing-bubble">
                <span></span>
                <span></span>
                <span></span>
            </div>
        </div>
    );
}
