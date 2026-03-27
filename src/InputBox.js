import React from "react";

function InputBox({ name, setName, generatePassword }) {
  return (
    <div>
      <input
        type="text"
        placeholder="Enter name"
        value={name}
        onChange={(e) => setName(e.target.value)}
      />
      <button onClick={generatePassword}>Generate</button>
    </div>
  );
}

export default InputBox;