import { StorybookConfig } from "@storybook/react-webpack5";

const config: StorybookConfig = {
  stories: ["../src/**/*.stories.@(js|jsx|ts|tsx)"],
  addons: [
    "@storybook/addon-links",
    "@storybook/addon-docs",
    "@storybook/addon-webpack5-compiler-babel",
    "@storybook/addon-themes",
  ],

  framework: {
    name: "@storybook/react-webpack5",
    options: {},
  },
  webpackFinal: async (webpackConfig) => {
    const defaultCssRule = webpackConfig.module?.rules?.find(
      (rule) =>
        typeof rule === "object" &&
        rule !== null &&
        rule.test instanceof RegExp &&
        rule.test.test("file.css"),
    );

    if (defaultCssRule && typeof defaultCssRule === "object") {
      defaultCssRule.exclude = /\.module\.css$/;
    }

    webpackConfig.module ??= { rules: [] };
    webpackConfig.module.rules ??= [];

    webpackConfig.module.rules.push({
      test: /\.module\.css$/,
      use: [
        "style-loader",
        {
          loader: "css-loader",
          options: {
            modules: {
              namedExport: false,
            },
          },
        },
      ],
    });

    return webpackConfig;
  },
};

export default config;
