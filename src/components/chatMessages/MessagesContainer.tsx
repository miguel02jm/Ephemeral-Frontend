import { useTranslation } from "react-i18next";
import UserMessage from "./UserMessage";
import BotMessage from "./BotMessage";
import type { Message } from "../../types/Message";

interface MessagesContainerProps {
  messages: Message[];
}

export default function MessagesContainer({
  messages,
}: MessagesContainerProps) {
  const { t } = useTranslation();

  return (
    <div className="p-4 h-full">
      {messages.length === 0 ? (
        <div className="flex items-center justify-center flex-col gap-3 h-full">
          <p className="text-4xl font-primary text-text-tertiary">
            {t("chat_initial_greeting")}
          </p>
          <p className="text font-primary text-text-tertiary">
            {t("chat_initial_description")}
          </p>
        </div>
      ) : (
        <div className="space-y-4">
          {messages.map((message) => (
            <div key={message.message_id}>
              {message.sender === "user" ? (
                <UserMessage text={message.text} />
              ) : (
                <BotMessage text={message.text} />
              )}
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
