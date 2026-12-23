import {
  createContext,
  useCallback,
  useContext,
  useState,
  type ReactNode,
} from "react";

export type Theme = "dark" | "light";

type ThemeContextValue = {
  theme: Theme;
  toggle: () => void;
  setTheme: (t: Theme) => void;
};

const ThemeContext = createContext<ThemeContextValue>({
  theme: "light",
  toggle: () => {},
  setTheme: () => {},
});

function readInitialTheme(): Theme {
  if (typeof document !== "undefined") {
    const attr = document.documentElement.getAttribute("data-theme");
    if (attr === "light" || attr === "dark") return attr;
  }
  return "light";
}

export function ThemeProvider({ children }: { children: ReactNode }) {
  // The inline script in index.html has already applied the correct
  // data-theme attribute before paint; we simply read it here.
  const [theme, setThemeState] = useState<Theme>(readInitialTheme);

  const setTheme = useCallback((t: Theme) => {
    setThemeState(t);
    const root = document.documentElement;
    // The home page changes in one go: its thousands of marks cannot fade (see story.css).
    root.setAttribute("data-theme-switching", "");
    root.setAttribute("data-theme", t);
    void getComputedStyle(document.body).color;
    requestAnimationFrame(() => root.removeAttribute("data-theme-switching"));
    // Keep the browser chrome (mobile address bar) in the same theme.
    document.querySelector('meta[name="theme-color"]')?.setAttribute("content", t === "light" ? "#FAF9F5" : "#15141B");
    try {
      localStorage.setItem("theme", t);
    } catch {
      /* storage unavailable */
    }
  }, []);

  const toggle = useCallback(() => {
    setTheme(theme === "dark" ? "light" : "dark");
  }, [theme, setTheme]);

  return (
    <ThemeContext.Provider value={{ theme, toggle, setTheme }}>
      {children}
    </ThemeContext.Provider>
  );
}

// eslint-disable-next-line react-refresh/only-export-components
export function useTheme() {
  return useContext(ThemeContext);
}
