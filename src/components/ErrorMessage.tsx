export default function ErrorMessage({ message }: { message?: string }) {
  return (
    <div className="min-h-[20px] text-error text-sm mb-2">{message ?? ""}</div>
  );
}
