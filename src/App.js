import React, { useState } from "react";

function App() {
  const [input, setInput] = useState("");
  const [submittedText, setSubmittedText] = useState("");

  const handleKeyDown = (e) => {
    if (e.key === "Enter") {
      setSubmittedText(input);
      setInput("");
    }
  };

  return (
    <div className="container">
      <input
        type="text"
        className="input-box"
        placeholder="Type and press Enter"
        value={input}
        onChange={(e) => setInput(e.target.value)}
        onKeyDown={handleKeyDown}
      />

      {submittedText && (
        <p className="output">You typed: {submittedText}</p>
      )}
    </div>
  );
}

export default App;