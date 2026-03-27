import React from "react";

function PasswordDisplay({ password, savePassword }) {
  return (
    <div>
      <input type="text" value={password} readOnly />
      <button onClick={savePassword}>Save</button>
    </div>
  );
}

export default PasswordDisplay;