import { useState } from "react";
import Middle from "./Middle";

export default function Parent() {
  const [message, setMessage] = useState("Hello from Parent!");

  return (
    <div style={{ border: "1px solid green", padding: "10px" }}>
      <h2>Parent Component</h2>

      <Middle
        message={message}
        changeMessage={setMessage}
      />
    </div>
  );
}
