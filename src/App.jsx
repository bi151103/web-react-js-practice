import { useState } from "react";
import "./App.css";
import ChildComponent from "./components/child-component/child-component";
import AnotherComponent from "./components/another-component/another-component";
import ChildChildComponent from "./components/child-component/child-child-component/child-child-component";
import { TimerComponent } from "../timer-component/timer-component";
import StateComponent from "./components/state-component/state-component";

function App() {
  const [count, setCount] = useState(0);
  function appFunc() {
    console.log("this is a function call from app");
    return <>this is a function call from app</>;
  }
  return (
    <>
      <ChildChildComponent
        childComp={
          <AnotherComponent func={appFunc}>
            <ChildComponent attr="valuuuue" />
          </AnotherComponent>
        }
        obj={{ firstProp: "FirstPropValue" }}
        arr={[
          { id: 1, displayed: false, value: "firstItem" },
          { id: 2, displayed: true, value: "secondItem" },
        ]}
      />
      <TimerComponent />
      <StateComponent />
    </>
  );
}

export default App;
