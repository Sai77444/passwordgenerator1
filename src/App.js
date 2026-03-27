import React, { useState } from "react";
import "./App.css";

function App() {
  const [name, setName] = useState("");
  const [password, setPassword] = useState("");

  const [includeUpper, setIncludeUpper] = useState(true);
  const [includeNumber, setIncludeNumber] = useState(true);
  const [includeSpecial, setIncludeSpecial] = useState(true);

  const generatePassword = () => {
    if (!name) return;

    let chars = "";

    if (includeUpper) chars += "ABCDEFGHIJKLMNOPQRSTUVWXYZ";
    if (includeNumber) chars += "0123456789";
    if (includeSpecial) chars += "!@#$";

    // fallback if nothing selected
    if (chars === "") chars = "abcdefghijklmnopqrstuvwxyz";

    let randomPart = "";

    for (let i = 0; i < 5; i++) {
      randomPart += chars.charAt(Math.floor(Math.random() * chars.length));
    }

    // name fixed at start
    let finalPassword = name.toLowerCase() + "" + randomPart;

    setPassword(finalPassword);
  };

  const getStrength = () => {
    let score = 0;

    if (password.length > 6) score++;
    if (password.match(/[A-Z]/)) score++;
    if (password.match(/[0-9]/)) score++;
    if (password.match(/[!@#$]/)) score++;

    if (score <= 1) return "Weak";
    if (score <= 3) return "Medium";
    return "Strong";
  };

  return (
    <div className="container">
      <div className="card">
        <h1>Password Generator</h1>

        <input
          type="text"
          placeholder="Enter your name"
          value={name}
          onChange={(e) => setName(e.target.value)}
        />

        <div className="options">
          <label>
            <input
              type="checkbox"
              checked={includeUpper}
              onChange={() => setIncludeUpper(!includeUpper)}
            />
            Uppercase
          </label>

          <label>
            <input
              type="checkbox"
              checked={includeNumber}
              onChange={() => setIncludeNumber(!includeNumber)}
            />
            Numbers
          </label>

          <label>
            <input
              type="checkbox"
              checked={includeSpecial}
              onChange={() => setIncludeSpecial(!includeSpecial)}
            />
            Special (!@#$)
          </label>
        </div>

        <button onClick={generatePassword}>
          Generate Password
        </button>

        <input
          type="text"
          value={password}
          readOnly
          placeholder="Your password"
          className="result"
        />

        {password && (
          <p className={`strength ${getStrength().toLowerCase()}`}>
            Strength: {getStrength()}
          </p>
        )}
      </div>
    </div>
  );
}

export default App;