export default function Divider({ text = "or" }) {
  return (
    <div className="flex items-center justify-center my-4">
      <div className="flex-1 h-px bg-text-tertiary"></div>
      <span className="px-4 text-sm text-text-tertiary">{text}</span>
      <div className="flex-1 h-px bg-text-tertiary"></div>
    </div>
  );
}
