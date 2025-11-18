import { useRef } from "react";
import { useTranslation } from "react-i18next";

import UserMessage from "./UserMessage";
import BotMessage from "./BotMessage";
import type { Message } from "../../types/Message";

export default function MessagesContainer({
  messages,
}: {
  messages: Message[];
}) {
  const { t } = useTranslation();

  return (
    <>
      {messages.length === 0 ? (
        <div className="flex items-center justify-center h-full flex-col gap-3">
          <p className="text-4xl font-primary text-text-tertiary">
            {t("chat_initial_greeting")}
          </p>
          <p className="text font-primary text-text-tertiary">
            {t("chat_initial_description")}
          </p>
        </div>
      ) : (
        messages.map((message) => (
          <div key={message.message_id}>
            {message.sender === "user" ? (
              <UserMessage text={message.text} />
            ) : (
              <BotMessage text={message.text} />
            )}
          </div>
        ))
      )}
    </>
  );
}
