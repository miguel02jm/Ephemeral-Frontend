export default function PrimaryInput({ className = "", ...rest }) {
  return (
    <div>
      <input
        {...rest}
        className={`block w-full p-4 bg-bg-secondary text-text-primary rounded outline-none focus:ring-2 focus:ring-primary ${className}`}
      />
    </div>
  );
}
