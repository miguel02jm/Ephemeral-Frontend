interface BotMessageProps {
  text: string;
}

export default function BotMessage({ text }: BotMessageProps) {
  return (
    <div className="flex justify-start mb-4 animate-fadeIn">
      <div className="max-w-[70%] bg-gray-200 text-gray-800 rounded-2xl rounded-tl-sm px-4 py-2 shadow-md">
        <p className="text-sm sm:text-base break-words">{text}</p>
      </div>
    </div>
  );
}
