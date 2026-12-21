"use client";

import { createContext, useContext, useEffect, useRef, useState, type ReactNode } from "react";

type Theme = "light" | "dark";

const ThemeContext = createContext<{ theme: Theme; toggleTheme: () => void }>({
  theme: "dark",
  toggleTheme: () => {},
});

export function useTheme() {
  return useContext(ThemeContext);
}

export default function ThemeProvider({ children }: { children: ReactNode }) {
  const [theme, setTheme] = useState<Theme>("dark");
  const initialized = useRef(false);

  useEffect(() => {
    const root = document.documentElement;
    if (!initialized.current) {
      initialized.current = true;
      const saved = window.localStorage.getItem("rishav-theme") as Theme | null;
      const initialTheme = saved === "light" || saved === "dark" ? saved : "dark";
      if (initialTheme !== theme) {
        setTheme(initialTheme);
      }
      root.classList.toggle("dark", initialTheme === "dark");
      root.style.colorScheme = initialTheme;
      window.localStorage.setItem("rishav-theme", initialTheme);
      return;
    }

    root.classList.toggle("dark", theme === "dark");
    root.style.colorScheme = theme;
    window.localStorage.setItem("rishav-theme", theme);
  }, [theme]);

  const toggleTheme = () => setTheme((t) => (t === "light" ? "dark" : "light"));

  return <ThemeContext.Provider value={{ theme, toggleTheme }}>{children}</ThemeContext.Provider>;
}
