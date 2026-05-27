"use client";
import { useState } from "react";
export default function ButtonStateComponent() {
  //handle click
  //normal vriable
  let count = 0;
  function handleClick() {
    count++;
    console.log("count with normal vriable: ", count);
  }
  //state variable
  let [stateCount, setStateCount] = useState<number>(0);
  function handleStateClick() {
    setStateCount(stateCount + 1);
    console.log("count with state variable: ", stateCount);
  }
  return (
    <>
      {/* with normal  */}
      <button
        onClick={handleClick}
        className="bg-blue-400 px-4 py-4 rounded text-white font-bold"
      >
        Count: {count}
      </button>
      {/* with state */}

      <button
        onClick={handleStateClick}
        className="bg-green-400 px-4 py-4 rounded text-white font-bold m-2"
      >
        State Count: {stateCount}
      </button>
    </>
  );
}
