import React from "react";
import BotMessage from "./BotMessage";
import UserMessage from "./UserMessage";

export interface Message {
  text: string;
  type?: "texto" | "imagen";
  sender: "Usuario" | "Chatbot";
}

interface MessagesProps {
  containerRef: React.RefObject<HTMLDivElement | null>;
  messages: Message[];
}

const Messages: React.FC<MessagesProps> = ({ containerRef, messages }) => {
  return (
    <div
      className="container my-3 custom-scroll"
      style={{
        maxHeight: "75vh",
        overflowY: "auto",
      }}
      ref={containerRef}
    >
      {messages.map((message, index) => (
        <div key={index} className="mb-2">
          {message.sender === "Usuario" ? (
            <UserMessage text={message.text} type={message.type} />
          ) : (
            <BotMessage text={message.text} />
          )}
        </div>
      ))}
    </div>
  );
};

export default Messages;
