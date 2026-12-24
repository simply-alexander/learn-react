import React from "react";
import { createRoot } from "react-dom/client";

const buttonText = 'Click Here!';
const style = { backgroundColor: 'blue', color: 'white' };

class App extends React.Component {
  render() {
    return (
      <div>
        <label className="label" htmlFor="name">
          Enter Name:
        </label>
        <input id="name" type="text" />
        <button style={ style }>
          {buttonText}
        </button>
      </div>
    );
  }
}

createRoot(document.getElementById("root")).render(<App />);
