import React, { createContext, useContext, useEffect, useMemo, useReducer } from "react";
import seedData from "./seedData.js";

export const STORAGE_KEY = "ftadsp-data";

const StoreContext = createContext();

function loadState() {
  const raw = localStorage.getItem(STORAGE_KEY);
  if (!raw) {
    return { ...seedData, dataSource: "seed" };
  }
  try {
    const parsed = JSON.parse(raw);
    return { ...seedData, ...parsed, dataSource: "localStorage" };
  } catch (error) {
    return { ...seedData, dataSource: "seed" };
  }
}

function persistState(state) {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
}

function reducer(state, action) {
  switch (action.type) {
    case "squad/add":
      return { ...state, squads: [...state.squads, action.payload] };
    case "squad/update":
      return {
        ...state,
        squads: state.squads.map((squad) => (squad.id === action.payload.id ? action.payload : squad))
      };
    case "squad/delete":
      return {
        ...state,
        squads: state.squads.filter((squad) => squad.id !== action.payload)
      };
    case "formation/add":
      return { ...state, formations: [...state.formations, action.payload] };
    case "formation/update":
      return {
        ...state,
        formations: state.formations.map((formation) =>
          formation.id === action.payload.id ? action.payload : formation
        )
      };
    case "formation/delete":
      return {
        ...state,
        formations: state.formations.filter((formation) => formation.id !== action.payload)
      };
    case "evaluation/add":
      return { ...state, evaluations: [action.payload, ...state.evaluations] };
    case "reset":
      return { ...seedData, dataSource: "seed" };
    default:
      return state;
  }
}

export function StoreProvider({ children }) {
  const [state, dispatch] = useReducer(reducer, seedData, loadState);

  useEffect(() => {
    persistState(state);
  }, [state]);

  const value = useMemo(() => ({ state, dispatch }), [state]);

  return <StoreContext.Provider value={value}>{children}</StoreContext.Provider>;
}

export function useStore() {
  const context = useContext(StoreContext);
  if (!context) {
    throw new Error("useStore must be used within StoreProvider");
  }
  return context;
}
