// useState : react hook that allows store / update state in a functional component
import { useState } from "react";
// importing styles
import "../App.css";

export default function Counter() {
  // create count as current state , setCount as function to update count , and initialize count to 0
  const [count, setCount] = useState(0);

  // increase count by 1 by using previous value of count
  function increment() {
    setCount((prev) => prev + 1);
  }

  // same logic as increment but decrease count by 1 instead
  function decrement() {
    setCount((prev) => prev - 1);
  }

  // reset count to 0
  function reset() {
    setCount(0);
  }

  // jsx to render what the user sees on the page
  return (
    // wrapper
    <div className="counter-wrapper">
      {/* Glass card : holds main content */}
      <div className="card card-animate-in">
        <button className="top-button" onClick={increment}>
          Increment
        </button>

        <h1>Counter</h1>

        <p className="count">Count: {count}</p>

        <button className="bottom-button" onClick={decrement}>
          Decrement
        </button>
      </div>

      <button className="reset-button" onClick={reset}>
        Reset
      </button>
    </div>
  );
}
