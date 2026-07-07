import { useState } from "react";
import "./state-component.css";

export default function StateComponent() {
  const [state, setState] = useState(200);
  const [btnClass, setBtnClass] = useState("bg-green");
  const [inputValue, setInputValue] = useState("");

  function incState() {
    setState(state + 1);
    setState(state + 1);
  }
  function incState3Units() {
    setState((state) => state + 1);
    setState((state) => state + 1);
    setState((state) => state + 1);
  }
  function onBtnHover() {
    setBtnClass(btnClass === "bg-green" ? "" : "bg-green");
  }
  function onInputChange() {
    setInputValue(document.querySelector("#input").value);
  }
  return (
    <>
      <div>{state}</div>
      <button onClick={incState} className={btnClass} onMouseOver={onBtnHover}>
        Change state
      </button>
      <button
        onClick={incState3Units}
        className={btnClass}
        onMouseOver={onBtnHover}
      >
        Change state 3 units
      </button>
      <input id="input" value={inputValue} onChange={onInputChange} />
      <div>{inputValue}</div>
      <button onClick={() => setInputValue("")}>Reset input</button>
    </>
  );
}
