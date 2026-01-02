export default function Child({ message, changeMessage }) {
  return (
    <div style={{ border: "1px solid gray", padding: "10px" }}>
      <h3>Child Component</h3>
      <p>Message: {message}</p>

      <button onClick={() => changeMessage("Message changed by Child!")}>
        Change Message
      </button>
    </div>
  );
}
