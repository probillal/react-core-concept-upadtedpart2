import React, { useState } from "react";

const Player = () => {
  const [run, setRun] = useState(0);
  const [four, SetFour] = useState(0);
  const [six, setSix] = useState(0);
  const handleSingle = () => {
    const updatedRun = run + 1;
    setRun(updatedRun);
  };

  const handleFour = () => {
    const updatedRun = run + 4;
    const updateFour = four + 1;
    SetFour(updateFour);
    setRun(updatedRun);
  };

  const handleSix = () => {
    const updatedRun = run + 6;
    const updateSix = six + 1;
    setSix(updateSix);
    setRun(updatedRun);
  };
  return (
    <div>
      {run >= 50 && <p>Your Score: 50</p>}
      <h2>Six: {six}</h2>
      <h2>Four: {four} </h2>
      <h1>Score: {run} </h1>
      <button onClick={handleSingle}>Single</button>
      <button onClick={handleFour}>Four</button>
      <button onClick={handleSix}>Six</button>
    </div>
  );
};

export default Player;
