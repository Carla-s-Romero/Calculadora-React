import { GoogleGenerativeAI } from "@google/generative-ai";
import { useState } from "react";

export function ChatIA() {
  const [messages, setMessages] = useState([]);
  const [input, setInput] = useState("");

  const sendMessage = async () => {
    const genAI = new GoogleGenerativeAI("SUA_API_KEY");
    const model = genAI.getGenerativeModel({ model: "gemini-pro" });
    
    const result = await model.generateContent(input);
    const response = result.response.text();
    
    setMessages([...messages, { user: input, ai: response }]);
    setInput("");
  };

  return (
    <div>
      {messages.map((msg, i) => (
        <div key={i}>
          <p><strong>Você:</strong> {msg.user}</p>
          <p><strong>IA:</strong> {msg.ai}</p>
        </div>
      ))}
      <input value={input} onChange={(e) => setInput(e.target.value)} />
      <button onClick={sendMessage}>Enviar</button>
    </div>
  );
}

export default ChatIA;