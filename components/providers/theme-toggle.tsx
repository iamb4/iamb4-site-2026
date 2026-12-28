"use client";

import { Moon, Sun } from "lucide-react";
import { useTheme } from "next-themes";
import { useSyncExternalStore } from "react";
import { Label } from "@/components/ui/label";
import { Switch } from "@/components/ui/switch";

const subscribe = () => () => {};

/** False during server rendering and hydration, true after. */
function useMounted() {
  return useSyncExternalStore(
    subscribe,
    () => true,
    () => false,
  );
}

export function ThemeToggle() {
  const { setTheme, resolvedTheme } = useTheme();
  // The theme is only known in the browser. Render the light state until
  // hydration finishes so the server and client HTML match.
  const isDark = useMounted() && resolvedTheme === "dark";

  return (
    <div className="flex items-center space-x-2">
      <Label htmlFor="theme-toggle" className="flex items-center gap-1">
        {isDark ? <Moon size={14} /> : <Sun size={14} />}
      </Label>
      <Switch
        id="theme-toggle"
        aria-label="Dark mode"
        checked={isDark}
        onCheckedChange={(checked) => setTheme(checked ? "dark" : "light")}
      />
    </div>
  );
}
