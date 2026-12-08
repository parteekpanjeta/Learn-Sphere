export default function ErrorMessage({ message, onRetry }) {
  if (!message) return null;
  return (
    <div className="error-message" role="alert">
      <p>{message}</p>
      {onRetry && <button className="text-link" type="button" onClick={onRetry}>Try again</button>}
    </div>
  );
}
