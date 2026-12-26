import { Meta, StoryObj } from "@storybook/react-webpack5";
import { Button } from "../components/button";

const meta: Meta<typeof Button> = {
  component: Button,
  title: "Button",
  argTypes: {
    colorScheme: {
      control: "select",
      options: ["success", "info"],
    },
    variant: {
      control: "select",
      options: ["filled", "outline", "plain"],
    },
    rounded: {
      control: "boolean",
    },
  },
};

export default meta;

const label = "Click me";

type Story = StoryObj<typeof meta>;

export const Filled: Story = {
  args: {
    children: label,
    variant: "filled",
    colorScheme: "info",
    rounded: false,
    disabled: false,
  },
};

export const Outline: Story = {
  args: {
    children: label,
    variant: "outline",
    colorScheme: "info",
    rounded: false,
    disabled: false,
  },
};

export const Plain: Story = {
  args: {
    children: label,
    variant: "plain",
    colorScheme: "info",
    rounded: false,
    disabled: false,
  },
};
