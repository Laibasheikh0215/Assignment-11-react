import Child from "./Child";

export default function Middle({ message, changeMessage }) {
  return (
    <div style={{ border: "1px solid blue", padding: "10px" }}>
      <h3>Middle Component</h3>

      {/* Prop drilling happening here */}
      <Child
        message={message}
        changeMessage={changeMessage}
      />
    </div>
  );
}
