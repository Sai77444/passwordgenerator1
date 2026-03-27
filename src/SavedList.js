import React from "react";

function SavedList({ saved, deleteItem }) {
  return (
    <div>
      {saved.map((item, index) => (
        <div key={index}>
          <p>{item.name}</p>
          <p>{item.password}</p>
          <button onClick={() => deleteItem(index)}>Delete</button>
        </div>
      ))}
    </div>
  );
}

export default SavedList;