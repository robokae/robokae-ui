/// <reference path="./css.d.ts" />
import { Preview } from "@storybook/react";
import { GlobalStyle } from "../src/components/GlobalStyle";
import { ThemeProvider } from "styled-components";
import { getTheme } from "../src/theme/theme";
import { withThemeFromJSXProvider } from "@storybook/addon-themes";
import "../src/components/styles/tokens.css";

const preview: Preview = {
  decorators: [
    withThemeFromJSXProvider({
      themes: {
        light: getTheme("light"),
        dark: getTheme("dark"),
      },
      defaultTheme: "light",
      Provider: ThemeProvider,
      GlobalStyles: GlobalStyle,
    }),
    (Story, context) => {
      const theme = context.globals.theme === "dark" ? "dark" : "light";
      document.documentElement.dataset.theme = theme;
      document.body.style.backgroundColor = "var(--color-background-primary)";
      return Story();
    },
  ],
};

export default preview;
