export default function ErrorMessage({ message }: { message?: string }) {
  return <div className="text-destructive text-sm">{message ?? ""}</div>;
}
