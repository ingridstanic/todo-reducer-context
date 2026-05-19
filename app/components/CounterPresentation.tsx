"use client";

import { useContext } from "react";
import { CounterContext } from "../contexts/CounterContext";

export const CounterPresentation = () => {
  const { count } = useContext(CounterContext);
  return (
    <>
      <h1>{count}</h1>
    </>
  );
};
