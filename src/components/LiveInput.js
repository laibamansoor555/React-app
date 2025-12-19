import { useState } from "react";
function LiveInput() {
    const [data, setData] = useState("");
  return (
  <div className="input-container">
    <input
      type="text"
      className="text-input"
      placeholder="Enter your text"
      onChange={(e) => setData(e.target.value)}
    />

    <p className="output-text">
      You Typed : <span>{data}</span>
    </p>
  </div>
);
}
export default LiveInput;