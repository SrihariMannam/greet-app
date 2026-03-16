import React, { useState } from "react";
import "./App.css";

function App() {
  const [name, setName] = useState("");
  const [message, setMessage] = useState("");

  const sendName = async () => {
    const res = await fetch("http://localhost:5001/greet", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({ name: name }),
    });

    const data = await res.json();
    setMessage(data.message);
  };

  return (
    <div className="container">
      <h1>Greeting App</h1>

      <input
        type="text"
        placeholder="Enter your name"
        value={name}
        onChange={(e) => setName(e.target.value)}
      />

      <button onClick={sendName}>Submit</button>

      <h2>{message}</h2>
    </div>
  );
}

export default App;