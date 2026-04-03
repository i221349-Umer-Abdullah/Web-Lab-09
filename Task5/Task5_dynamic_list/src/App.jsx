import React from "react";

function App() {

  const addItem = () => {
    const input = document.getElementById("itemInput");
    const value = input.value;

    if (value.trim() === "") return;

    const li = document.createElement("li");
    li.textContent = value;

    // styling
    li.style.border = "1px solid black";
    li.style.padding = "8px";
    li.style.margin = "5px 0";

    const list = document.getElementById("itemList");
    list.appendChild(li);

    input.value = "";
  };

  const removeLastItem = () => {
    const list = document.getElementById("itemList");
    if (list.lastChild) {
      list.removeChild(list.lastChild);
    }
  };

  return (
    <div style={{ padding: "20px", fontFamily: "Arial" }}>
      <h1>My Favorite Items</h1>

      <input
        id="itemInput"
        type="text"
        placeholder="Enter an item"
        style={{ padding: "8px", marginRight: "10px" }}
      />

      <button onClick={addItem} style={{ marginRight: "10px" }}>
        Add Item
      </button>

      <button onClick={removeLastItem}>
        Remove Last Item
      </button>

      <ul id="itemList" style={{ marginTop: "20px" }}>
      </ul>
    </div>
  );
}

export default App;