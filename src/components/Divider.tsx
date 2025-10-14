type DividerProps = {
  text?: string;
};

export default function Divider({ text }: DividerProps) {
  return (
    <div className="flex items-center justify-center my-4">
      <div className="flex-1 h-px bg-text-tertiary"></div>
      {text && <span className="text-text-tertiary px-2">{text}</span>}
      <div className="flex-1 h-px bg-text-tertiary"></div>
    </div>
  );
}
