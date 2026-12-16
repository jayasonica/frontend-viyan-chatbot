
import { API_BASE_URL } from "./api.config";
import { CHAT_POST } from "./api.routes";

export async function sendChatMessage(
    question,
    previousQuestion = null,
    previousAnswer = null
) {
    const response = await fetch(`${API_BASE_URL}${CHAT_POST}`, {
        method: "POST",
        headers: {
            "Content-Type": "application/json",
        },
        body: JSON.stringify({
            question,
            previous_question: previousQuestion,
            previous_answer: previousAnswer,
        }),
    });

    const data = await response.json().catch(() => ({}));

    if (!response.ok) {
        throw new Error(
            data.detail || "Unable to connect to the chatbot. Please try again."
        );
    }

    if (!data.answer) {
        throw new Error("The chatbot returned an empty response.");
    }

    return data;
}
