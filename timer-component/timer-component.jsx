import { useState } from "react";
import TimerComponentChild from "./timer-component-child/timer-component-child";

export function TimerComponent() {
  const [timer, setTimer] = useState(0);
  const timerId = setTimeout(() => {
    setTimer(timer + 1);
  }, 1000);
  return <TimerComponentChild timer={timer} />;
}
