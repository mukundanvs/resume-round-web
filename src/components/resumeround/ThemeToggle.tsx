import { useEffect, useState } from "react";
import { Moon, Sun } from "lucide-react";

import { Button } from "@/components/ui/button";

type Theme = "light" | "dark";

const themeStorageKey = "resumeround-theme";

export function ThemeToggle() {
  const [theme, setTheme] = useState<Theme>("light");

  useEffect(() => {
    let savedTheme: string | null = null;
    try {
      savedTheme = window.localStorage.getItem(themeStorageKey);
    } catch {
      savedTheme = null;
    }

    const initialTheme: Theme =
      savedTheme === "dark" || savedTheme === "light"
        ? savedTheme
        : window.matchMedia("(prefers-color-scheme: dark)").matches
          ? "dark"
          : "light";
    setTheme(initialTheme);
    document.documentElement.dataset["theme"] = initialTheme;
  }, []);

  function toggleTheme() {
    const nextTheme = theme === "dark" ? "light" : "dark";
    setTheme(nextTheme);
    document.documentElement.dataset["theme"] = nextTheme;
    try {
      window.localStorage.setItem(themeStorageKey, nextTheme);
    } catch {
      // The current page theme still changes when storage is unavailable.
    }
  }

  const nextThemeLabel = theme === "dark" ? "light" : "dark";

  return (
    <Button
      type="button"
      variant="outline"
      className="rr-theme-toggle"
      aria-label={`Switch to ${nextThemeLabel} theme`}
      aria-pressed={theme === "dark"}
      title={`Switch to ${nextThemeLabel} theme`}
      onClick={toggleTheme}
    >
      {theme === "dark" ? <Sun aria-hidden="true" /> : <Moon aria-hidden="true" />}
      {theme === "dark" ? "Light theme" : "Dark theme"}
    </Button>
  );
}