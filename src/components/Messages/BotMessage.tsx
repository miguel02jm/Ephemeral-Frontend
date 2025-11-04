import "../../styles/UserBotMessages.css";

interface BotMessageProps {
  text: string;
}

export default function BotMessage({ text }: BotMessageProps) {
  return (
    <div>
      <div className="container d-flex justify-content-start align-items-center message-appear fs-5 px-3 pt-3">
        {text}
      </div>
    </div>
  );
}
