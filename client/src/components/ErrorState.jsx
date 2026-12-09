export default function ErrorState({ message, onRetry }) {
  return (
    <div role="alert" className="error">
      <p>{message}</p>
      {onRetry && <button onClick={onRetry}>Повторить</button>}
    </div>
  );
}
