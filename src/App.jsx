import "./App.css";
import Counter from "./Counter";
import Player from "./Player";

function App() {
  function handleClick() {
    alert("click 1");
  }
  const handleClick3 = () => {
    alert("click 3");
  };
  const handleClick4 = () => alert("click 4");
  const handleAdd5 = (num) => {
    const newNum = num + 5;
    alert(newNum);
  };
  return (
    <>
      <section id="center">
        <h1>Get started</h1>
        {/* player component */}
        <Player></Player>
        {/* count component */}
        <Counter></Counter>
        <button onClick={handleClick}>Click Me1</button>
        <button
          onClick={function handleClick2() {
            alert("click 2");
          }}
        >
          Click Me2
        </button>
        <button onClick={handleClick3}>Click Me3</button>
        <button onClick={handleClick4}>Click Me4</button>
        <button onClick={() => alert("click 5")}>Click Me5</button>
        <button onClick={() => handleAdd5(10)}>Add 5</button>
      </section>
    </>
  );
}

export default App;
