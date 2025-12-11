interface BotMessageProps {
  text: string;
}

export default function BotMessage({ text }: BotMessageProps) {
  return (
    <div className="w-full">
      <div className="bg-secondary text-text-primary px-4 py-2 shadow-md">
        <p className="text-sm sm:text-base break-words">{text}</p>
      </div>
    </div>
  );
}
