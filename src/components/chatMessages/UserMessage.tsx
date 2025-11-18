interface UserMessageProps {
  text: string;
}

export default function UserMessage({ text }: UserMessageProps) {
  return (
    <div className="flex justify-end mb-4 animate-fadeIn">
      <div className="max-w-[70%] bg-blue-500 text-white rounded-2xl rounded-tr-sm px-4 py-2 shadow-md">
        <p className="text-sm sm:text-base break-words">{text}</p>
      </div>
    </div>
  );
}
