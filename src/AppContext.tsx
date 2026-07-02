import { createContext, useContext, useEffect, useState, ReactNode } from "react";

interface AppState {
  theme: "light" | "dark";
  toggleTheme: () => void;
  /** Advanced Bridge mode — off by default so ICSE students aren't overwhelmed */
  bridgeMode: boolean;
  toggleBridge: () => void;
}

const Ctx = createContext<AppState>({
  theme: "light",
  toggleTheme: () => {},
  bridgeMode: false,
  toggleBridge: () => {},
});

export function AppProvider({ children }: { children: ReactNode }) {
  const [theme, setTheme] = useState<"light" | "dark">(() => {
    const saved = localStorage.getItem("phygine-theme");
    if (saved === "light" || saved === "dark") return saved;
    return window.matchMedia?.("(prefers-color-scheme: dark)").matches ? "dark" : "light";
  });
  const [bridgeMode, setBridgeMode] = useState<boolean>(
    () => localStorage.getItem("phygine-bridge") === "1"
  );

  useEffect(() => {
    document.documentElement.setAttribute("data-theme", theme);
    localStorage.setItem("phygine-theme", theme);
  }, [theme]);

  useEffect(() => {
    localStorage.setItem("phygine-bridge", bridgeMode ? "1" : "0");
  }, [bridgeMode]);

  return (
    <Ctx.Provider
      value={{
        theme,
        toggleTheme: () => setTheme((t) => (t === "light" ? "dark" : "light")),
        bridgeMode,
        toggleBridge: () => setBridgeMode((b) => !b),
      }}
    >
      {children}
    </Ctx.Provider>
  );
}

export function useApp() {
  return useContext(Ctx);
}
