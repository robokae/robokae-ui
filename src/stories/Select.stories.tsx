import { Meta, StoryObj } from "@storybook/react-webpack5";
import { Select } from "../components/select";
import { ChevronDown } from "react-bootstrap-icons";

const meta: Meta<typeof Select> = {
  component: Select,
  title: "Select",
};

export default meta;

const options = [
  { label: "Gelato", value: "gelato" },
  { label: "Milkshake", value: "milkshake" },
  { label: "Chocolate", value: "chocolate" },
  { label: "Pastry", value: "pastry" },
  { label: "Muffin", value: "muffin" },
  { label: "Gelato", value: "gelato1" },
  { label: "Milkshake", value: "milkshake1" },
  { label: "Chocolate", value: "chocolate1" },
  { label: "Pastry", value: "pastry1" },
  { label: "Muffin", value: "muffin1" },
];

export const Default: StoryObj<typeof meta> = {
  args: {
    options: options,
    onValueChange: (value) => console.log(`Selected item: ${value}`),
    indicator: <ChevronDown />,
  },
};
