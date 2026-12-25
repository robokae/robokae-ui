import { Meta, StoryObj } from "@storybook/react-webpack5";
import { Input } from "../components/input";
import { ComponentProps } from "react";

const meta: Meta<typeof Input> = {
  component: Input,
  title: "Input",
};

export default meta;

export const Default: StoryObj<typeof Input> = {
  args: {
    label: "Label",
    errorMessage: "",
  },
};
