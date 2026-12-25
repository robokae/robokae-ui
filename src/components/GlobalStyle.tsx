import { createGlobalStyle } from "styled-components";
import { typography } from "../constants";

export const GlobalStyle = createGlobalStyle`
    html, body {
        font-family: ${typography.primaryFont}, Arial, Helvetica, sans-serif;
        font-size: ${typography.fontSize.body};
        margin: 0;
        padding: 0;
        box-sizing: border-box;
        background: ${({ theme }) => theme.background.primary};
        color: ${({ theme }) => theme.text.primary};
    }

    button, input, label, select, textarea, option, optgroup {
        font-size: inherit;
        font-family: inherit;
        color: inherit;
    }
`;
