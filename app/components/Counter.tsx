"use client";

import { useState } from "react";
import { CounterContext, CounterContextType } from "../contexts/CounterContext";
import { CounterPresentation } from "./CounterPresentation";
import { ButtonComponent } from "./ButtonComponent";

export const Counter = () => {
  const [context, setContext] = useState<CounterContextType>({
    count: 0,
    increase: () => {
      setContext((prev) => ({
        ...prev,
        count: prev.count++,
      }));
    },
    decrease: () => {
      setContext((prev) => ({
        ...prev,
        count: prev.count--,
      }));
    },
  });

  return (
    <CounterContext.Provider value={context}>
      <CounterPresentation />
      <ButtonComponent />
    </CounterContext.Provider>
  );
};
