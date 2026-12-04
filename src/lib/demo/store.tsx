import { createContext, useContext, useEffect, useState, type ReactNode } from "react";
import { demoStateSchema } from "./schema";
import { createInitialState, type DemoState, type Order, type Research } from "./model";
interface DemoContextValue {
  state: DemoState;
  update: (fn: (s: DemoState) => DemoState) => void;
  addResearch: (r: Research) => void;
  addOrder: (o: Order) => void;
}
const DemoContext = createContext<DemoContextValue | null>(null);
const STORAGE_KEY = "evidencex-demo-v1";
export function DemoProvider({ children }: { children: ReactNode }) {
  const [state, setState] = useState<DemoState>(createInitialState);
  const [loaded, setLoaded] = useState(false);
  useEffect(() => {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (raw) {
        const parsed = demoStateSchema.safeParse(JSON.parse(raw));
        if (parsed.success) setState(parsed.data);
      }
    } catch {
      /* Invalid local Demo data falls back to seeds. */
    }
    setLoaded(true);
  }, []);
  useEffect(() => {
    if (loaded) {
      try {
        localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
      } catch {
        /* In-memory Demo remains usable when storage is unavailable. */
      }
    }
  }, [state, loaded]);
  const update = (fn: (s: DemoState) => DemoState) => setState(fn);
  return (
    <DemoContext.Provider
      value={{
        state,
        update,
        addResearch: (r) => update((s) => ({ ...s, research: [r, ...s.research] })),
        addOrder: (o) => update((s) => ({ ...s, orders: [o, ...s.orders] })),
      }}
    >
      {children}
    </DemoContext.Provider>
  );
}
export function useDemo() {
  const value = useContext(DemoContext);
  if (!value) throw new Error("DemoProvider is required");
  return value;
}
