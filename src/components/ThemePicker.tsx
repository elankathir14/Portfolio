import { useState } from "react";
export function ThemePicker() {
  const [mode, setMode] = useState(
    () => document.documentElement.dataset.theme ?? "system",
  );
  return (
    <select
      aria-label="Colour theme"
      className="rounded-full border border-line bg-panel px-3 py-2 text-sm font-medium"
      value={mode}
      onChange={(event) => {
        const choice = event.target.value;
        document.documentElement.dataset.theme = choice;
        setMode(choice);
        try {
          localStorage.setItem("portfolio-theme", choice);
        } catch {
          /* Session-only selection */
        }
      }}
    >
      <option value="system">System</option>
      <option value="dark">Dark</option>
      <option value="light">Light</option>
    </select>
  );
}
