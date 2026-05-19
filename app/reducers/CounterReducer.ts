import { Counter } from "../components/Counter";

export enum CounterActionTypes {
  INCREASE,
  DECREASE,
  RESET,
}

type CounterAction = {
  type: CounterActionTypes;
  payload?: number;
};

export const CounterReducer = (count: number, action: CounterAction) => {
  switch (action.type) {
    case CounterActionTypes.INCREASE:
      return count + 1;

    case CounterActionTypes.DECREASE:
      return count - 1;

    case CounterActionTypes.RESET:
      return 0;

    default:
      return count;
  }
};
