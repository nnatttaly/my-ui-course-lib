import type { Meta, StoryObj } from "@storybook/react-vite";
import { fn } from "storybook/test";
import { Button } from "./Button";
import type { ButtonProps } from "./ButtonProps";
import { SIZES, VARIANTS } from "./Button.constants";
import usageExample from "../../../.storybook/examples/ButtonExample.tsx?raw";

const states = [
  { label: "Обычное", state: undefined, disabled: false },
  { label: ":hover", state: "hover", disabled: false },
  { label: ":active", state: "active", disabled: false },
  { label: "Отключено", state: undefined, disabled: true },
] as const;

const meta = {
  title: "Компоненты/Button",
  component: Button,
  tags: ["autodocs"],
  args: {
    children: "Кнопка",
    variant: "fill",
    size: "s",
    disabled: false,
    onClick: fn(),
  },
  argTypes: {
    children: {
      control: "text",
      description: "Содержимое кнопки: текст или другие React-элементы.",
      table: { type: { summary: "ReactNode" } },
    },
    variant: {
      control: "select",
      options: VARIANTS,
      description: "Оформление: заливка, обводка или текстовая кнопка.",
      table: {
        type: { summary: VARIANTS.map((value) => `"${value}"`).join(" | ") },
      },
    },
    size: {
      control: "select",
      options: SIZES,
      description: "Размер кнопки: маленький, средний или большой.",
      table: {
        type: { summary: SIZES.map((value) => `"${value}"`).join(" | ") },
      },
    },
    disabled: {
      control: "boolean",
      description: "Отключает взаимодействие и вызов onClick.",
      table: { defaultValue: { summary: "false" } },
    },
    onClick: {
      control: false,
      description: "Обработчик нажатия. В Storybook вызов виден в Actions.",
      table: { type: { summary: "(event: React.MouseEvent) => void" } },
    },
    as: {
      control: false,
      description: "HTML-элемент: button или a. Для ссылки передайте href.",
      table: {
        type: { summary: '"button" | "a"' },
        defaultValue: { summary: '"button"' },
      },
    },
    icon: {
      control: false,
      description:
        "Декоративная иконка перед текстом. Для кнопки без текста задайте aria-label.",
      table: { type: { summary: "ReactNode" } },
    },
  },
  parameters: {
    controls: { include: ["children", "variant", "size", "disabled"] },
    docs: {
      description: {
        component:
          "Кнопка с тремя вариантами оформления, тремя размерами и поддержкой иконки. " +
          "Цвета и размеры задаёт ThemeProvider; для смены темы используйте useTheme().setTheme. " +
          "Поддерживает нативные пропсы выбранного элемента и ref.",
      },
      argTypes: {
        include: [
          "children",
          "variant",
          "size",
          "disabled",
          "onClick",
          "as",
          "icon",
        ],
      },
    },
  },
} satisfies Meta<ButtonProps>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Playground: Story = {
  name: "Настройки",
  parameters: {
    docs: {
      canvas: { sourceState: "shown" },
      source: {
        // Пути в исходнике примера приводим к расположению src/App.tsx.
        code: usageExample.replaceAll("../../src/", "./"),
        language: "tsx",
        type: "code",
      },
    },
  },
};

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
