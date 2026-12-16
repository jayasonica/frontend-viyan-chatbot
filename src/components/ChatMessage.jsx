
import { Bot } from "lucide-react";

export default function ChatMessage({ message, onFollowUp }) {
    const isUser = message.role === "user";

    return (
        <div className={`message-row ${isUser ? "user-row" : "assistant-row"}`}>
            {!isUser && (
                <div className="message-avatar">
                    <Bot size={17} />
                </div>
            )}

            <div>
                <div
                    className={`message-bubble ${isUser ? "user-bubble" : "assistant-bubble"
                        } ${message.isError ? "error-bubble" : ""}`}
                >
                    {message.content}
                </div>

                {!isUser && message.followUpQuestions?.length > 0 && (
                    <div className="follow-up-questions">
                        <p>Related questions</p>

                        {message.followUpQuestions.map((question, index) => (
                            <button
                                key={index}
                                type="button"
                                onClick={() => onFollowUp(question)}
                            >
                                {question}
                            </button>
                        ))}
                    </div>
                )}
            </div>
        </div>
    );
}
