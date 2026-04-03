import React, { useState } from "react";

function App() {

  // React DOM state
  const [reactColor, setReactColor] = useState("lightblue");

  // HTML DOM manipulation
  const changeHtmlColor = () => {
    const input = document.getElementById("htmlInput");
    const color = input.value;

    const box = document.getElementById("htmlColorBox");
    box.style.backgroundColor = color;

    input.value = "";
  };

  // React DOM manipulation
  const changeReactColor = () => {
    const input = document.getElementById("reactInput");
    const color = input.value;

    setReactColor(color);

    input.value = "";
  };

  return (
    <div style={{ padding: "20px", fontFamily: "Arial" }}>
      <h1>Color Changer (HTML DOM vs React DOM)</h1>

      {/* HTML DOM Section */}
      <h2>HTML DOM Manipulation</h2>

      <div
        id="htmlColorBox"
        style={{
          width: "150px",
          height: "150px",
          backgroundColor: "lightgray",
          marginBottom: "10px"
        }}
      ></div>

      <input
        id="htmlInput"
        type="text"
        placeholder="Enter color (e.g., red, #ff0000)"
      />

      <button onClick={changeHtmlColor}>
        Change Color (HTML DOM)
      </button>

      {/* React DOM Section */}
      <h2 style={{ marginTop: "30px" }}>React DOM Manipulation</h2>

      <div
        style={{
          width: "150px",
          height: "150px",
          backgroundColor: reactColor,
          marginBottom: "10px"
        }}
      ></div>

      <input
        id="reactInput"
        type="text"
        placeholder="Enter color (e.g., blue, #0000ff)"
      />

      <button onClick={changeReactColor}>
        Change Color (React DOM)
      </button>

      {/* Comparison Section */}
      <h2 style={{ marginTop: "30px" }}>Comparison</h2>

      <table border="1" cellPadding="10">
        <thead>
          <tr>
            <th>Aspect</th>
            <th>HTML DOM Approach</th>
            <th>React DOM Approach</th>
          </tr>
        </thead>
        <tbody>
          <tr>
            <td>How does it update UI?</td>
            <td>Directly changes element style</td>
            <td>Updates state → re-renders UI</td>
          </tr>
          <tr>
            <td>Touches DOM directly?</td>
            <td>Yes</td>
            <td>No (React handles it)</td>
          </tr>
          <tr>
            <td>On re-render?</td>
            <td>Changes may be lost</td>
            <td>State is preserved</td>
          </tr>
        </tbody>
      </table>
    </div>
  );
}

export default App;