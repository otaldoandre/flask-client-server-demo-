import { useState } from "react";

function App() {
  const [message, setMessage] = useState("");
  const [response, setResponse] = useState("");

  async function send() {
    const res = await fetch("http://127.0.0.1:5000/chat", {
      method: "POST",
      headers: {
        "Content-Type": "application/json"
      },
      body: JSON.stringify({ message })
    });

    const data = await res.json();
    setResponse(JSON.stringify(data, null, 2));
  }

  return (
    <div style={{ padding: "40px" }}>
      <h1>Chat React</h1>

      <input
        value={message}
        onChange={e => setMessage(e.target.value)}
        placeholder="Digite algo"
      />

      <button onClick={send}>Enviar</button>

      <pre>{response}</pre>
    </div>
  );
}

export default App;
