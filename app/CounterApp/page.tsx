"use client";

import { useReducer } from "react";
import { CounterActionTypes, CounterReducer } from "../reducers/CounterReducer";

const CounterApp = () => {
  const [count, counterDispatch] = useReducer(CounterReducer, 0);

  return (
    <>
      <h1>{count}</h1>
      <div>
        <button
          onClick={() => {
            counterDispatch({ type: CounterActionTypes.INCREASE });
          }}
        >
          ÖKA
        </button>
        <button
          onClick={() => {
            counterDispatch({ type: CounterActionTypes.DECREASE });
          }}
        >
          MINSKA
        </button>
        <button
          onClick={() => {
            counterDispatch({ type: CounterActionTypes.RESET });
          }}
        >
          RESET
        </button>
      </div>
    </>
  );
};
export default CounterApp;
