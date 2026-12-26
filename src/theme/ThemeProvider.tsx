import React, { useEffect, type PropsWithChildren } from "react";
import { useWebFonts } from "../hooks/useWebFonts";
import { typography } from "../constants";

interface ThemeProviderProps {
  theme?: "light" | "dark";
}

export const ThemeProvider: React.FC<PropsWithChildren<ThemeProviderProps>> = ({
  children,
  theme = "light",
}) => {
  useWebFonts(typography.fontFamilies);

  useEffect(() => {
    document.documentElement.dataset.theme = theme;
  }, [theme]);

  return <>{children}</>;
};
