// Steg 3 · Context: dela data med många komponenter utan att skicka props genom varje nivå.
import { createContext, useContext } from "react";
import type { ReactNode } from "react";
import type { Lan, LanAction } from "../types.ts";
import { lanReducer } from "../utils/lanReducer.ts";
import { useLocalStorage } from "../hooks/useLocalStorage.ts";

// Det som delas: listan och en funktion för att ändra den.
type LanContextVarde = {
  lan: Lan[];
  dispatch: (action: LanAction) => void;
};

// null betyder "ingen provider hittades". Det kontrollerar vi i useLan.
const LanContext = createContext<LanContextVarde | null>(null);

// Provider omger de komponenter som ska få tillgång till värdet.
export function LanProvider({ children }: { children: ReactNode }) {
  // Listan sparas i localStorage, så den finns kvar efter omladdning.
  const [lan, setLan] = useLocalStorage<Lan[]>("lan", []);

  // dispatch skickar en handling genom vår reducer från dag 6. prev är alltid senaste listan.
  function dispatch(action: LanAction) {
    setLan((prev) => lanReducer(prev, action));
  }

  return <LanContext.Provider value={{ lan, dispatch }}>{children}</LanContext.Provider>;
}

// Egen hook som alla komponenter använder. Den ger ett tydligt fel om man glömt provider.
export function useLan(): LanContextVarde {
  const varde = useContext(LanContext);
  if (varde === null) {
    throw new Error("useLan måste användas inuti en LanProvider");
  }
  return varde;
}
