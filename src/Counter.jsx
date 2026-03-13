import React, { useState } from "react";

const Counter = () => {
  const counterStyle = {
    border: "2px solid red",
    padding: "50px",
  };
  const [count, setCount] = useState(0);
  const handleAdd = () => {
    const newCount = count + 1;
    setCount(newCount);
  };
  return (
    <div style={counterStyle}>
      <h2>Count: {count} </h2>
      <button onClick={handleAdd}>Add</button>
    </div>
  );
};

export default Counter;
