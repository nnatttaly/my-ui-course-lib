import type { Meta, StoryObj } from "@storybook/react-vite";
import { fn } from "storybook/test";
import { Button } from "./Button";
import type { ButtonProps } from "./ButtonProps";
import { SIZES, VARIANTS } from "./Button.constants";

const states = [
  { label: "Обычное", state: undefined, disabled: false },
  { label: ":hover", state: "hover", disabled: false },
  { label: ":active", state: "active", disabled: false },
  { label: "Отключено", state: undefined, disabled: true },
] as const;

const meta = {
  title: "Компоненты/Button",
  component: Button,
  args: {
    children: "Кнопка",
    variant: "fill",
    size: "s",
    disabled: false,
    onClick: fn(),
  },
  argTypes: {
    children: { control: "text" },
    variant: {
      control: "select",
      options: VARIANTS,
      table: {
        type: { summary: VARIANTS.map((value) => `"${value}"`).join(" | ") },
      },
    },
    size: {
      control: "select",
      options: SIZES,
      table: {
        type: { summary: SIZES.map((value) => `"${value}"`).join(" | ") },
      },
    },
    disabled: { control: "boolean" },
    onClick: { control: false },
  },
  parameters: {
    controls: { include: ["children", "variant", "size", "disabled"] },
  },
} satisfies Meta<ButtonProps>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Playground: Story = { name: "Настройки" };

export const Disabled: Story = {
  name: "Отключённая кнопка",
  args: { disabled: true },
};

export const States: Story = {
  name: "Варианты и состояния",
  parameters: { controls: { disable: true } },
  render: (args) => (
    <div className="storybook-table-scroll">
      <table className="storybook-table">
        <thead>
          <tr>
            <th scope="col">Вариант</th>
            <th scope="col">Размер</th>
            {states.map(({ label }) => (
              <th key={label} scope="col">
                {label}
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          {VARIANTS.map((variant) =>
            SIZES.map((size) => (
              <tr key={`${variant}-${size}`}>
                <th scope="row">{variant}</th>
                <td>{size}</td>
                {states.map(({ label, state, disabled }) => (
                  <td key={label}>
                    <Button
                      {...args}
                      variant={variant}
                      size={size}
                      disabled={disabled}
                      data-state={state}
                    />
                  </td>
                ))}
              </tr>
            )),
          )}
        </tbody>
      </table>
    </div>
  ),
};
