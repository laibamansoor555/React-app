import { useState } from "react";
function Counter(){
    const [count , setCount] = useState(0);
    return (
  <div className="counter-container">
    <h2 className="counter-title">Counter : {count}</h2>

    <button
      className="counter-btn"
      onClick={() => setCount(count + 1)}
    >
      + Increment
    </button>
  </div>
);
}
export default Counter;