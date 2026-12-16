
import { useState } from "react";
import { sendChatMessage } from "../api/api.client";

const initialMessages = [
    {
        id: 1,
        role: "assistant",
        content:
            "Hello! Welcome to ViyanInfo. I'm your AI assistant. How can I help you today?",
    },
];

export default function useChat() {
    const [messages, setMessages] = useState(initialMessages);
    const [isLoading, setIsLoading] = useState(false);

    const sendMessage = async (question) => {
        const trimmedQuestion = question.trim();

        if (!trimmedQuestion || isLoading) return;

        const previousUserMessage = [...messages]
            .reverse()
            .find((message) => message.role === "user");

        const previousAssistantMessage = [...messages]
            .reverse()
            .find((message) => message.role === "assistant");

        const previousQuestion = previousUserMessage?.content || null;
        const previousAnswer = previousAssistantMessage?.content || null;

        const userMessage = {
            id: Date.now(),
            role: "user",
            content: trimmedQuestion,
        };

        setMessages((previous) => [...previous, userMessage]);
        setIsLoading(true);

        try {
            const data = await sendChatMessage(
                trimmedQuestion,
                previousQuestion,
                previousAnswer
            );

            setMessages((previous) => [
                ...previous,
                {
                    id: Date.now() + 1,
                    role: "assistant",
                    content: data.answer,
                    followUpQuestions: data.follow_up_questions || [],
                },
            ]);
        } catch (error) {
            setMessages((previous) => [
                ...previous,
                {
                    id: Date.now() + 1,
                    role: "assistant",
                    content: error.message,
                    isError: true,
                },
            ]);
        } finally {
            setIsLoading(false);
        }
    };

    return {
        messages,
        isLoading,
        sendMessage,
    };
}
