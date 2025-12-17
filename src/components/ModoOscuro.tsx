import { useEffect, useState } from "react";

export default function ModoOscuro() {
  const [isDark, setIsDark] = useState(false);

  // Detectar tema inicial
  useEffect(() => {
    const storedTheme = localStorage.getItem("theme");
    const prefersDark = window.matchMedia("(prefers-color-scheme: dark)").matches;

    if (storedTheme === "dark" || (!storedTheme && prefersDark)) {
      document.documentElement.classList.add("dark");
      setIsDark(true);
    }
  }, []);

  const toggleDarkMode = () => {
    document.documentElement.classList.toggle("dark");
    const nowDark = document.documentElement.classList.contains("dark");
    localStorage.setItem("theme", nowDark ? "dark" : "light");
    setIsDark(nowDark);
  };

  return (
    <button
      className="px-3 py-1 rounded bg-gray-700 hover:bg-gray-600 text-white"
      onClick={toggleDarkMode}
    >
      {isDark ? "🌙" : "☀️"}
    </button>
  );
}
