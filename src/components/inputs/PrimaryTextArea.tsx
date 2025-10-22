export default function PrimaryTextarea({ className = "", ...rest }) {
  return (
    <div>
      <textarea
        {...rest}
        className={`block w-full p-4 bg-bg-secondary text-text-primary rounded outline-none focus:ring-2 focus:ring-primary resize-none ${className}`}
      />
    </div>
  );
}
