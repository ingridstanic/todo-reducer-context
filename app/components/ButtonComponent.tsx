"use client";

import { useContext } from "react";
import { CounterContext } from "../contexts/CounterContext";

export const ButtonComponent = () => {
  const { increase, decrease } = useContext(CounterContext);
  return (
    <>
      <button onClick={increase}>Öka</button>
      <button onClick={decrease}>Minska</button>
    </>
  );
};
