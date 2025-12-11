interface UserMessageProps {
  text: string;
}

export default function UserMessage({ text }: UserMessageProps) {
  return (
    <div className="w-full">
      <div className="font-primary text-text-primary px-4 py-2 shadow-md">
        <p className="text-sm sm:text-base break-words">{text}</p>
      </div>
    </div>
  );
}
