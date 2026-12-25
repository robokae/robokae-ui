import { Meta, StoryObj } from "@storybook/react-webpack5";

import { Textarea } from "../components/textarea";

const meta: Meta<typeof Textarea> = {
  component: Textarea,
  title: "Textarea",
};

export default meta;

export const Default: StoryObj<typeof Textarea> = {
  args: {
    label: "Label",
    errorMessage: "",
  },
};
