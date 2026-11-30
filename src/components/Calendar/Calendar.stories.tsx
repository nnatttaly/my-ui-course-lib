import type { Meta, StoryObj } from "@storybook/react-vite";
import { useArgs } from "storybook/preview-api";
import { fn } from "storybook/test";
import { useLocale } from "../../locale";
import { Calendar } from "./Calendar";
import type { CalendarProps } from "./Calendar.types";
import usageExample from "../../../.storybook/examples/CalendarExample.tsx?raw";

function SelectedDate({ value }: Pick<CalendarProps, "value">) {
  const { locale } = useLocale();

  return (
    <p className="storybook-selection">
      Выбранная дата
      <output aria-label="Выбранная дата" aria-live="polite">
        {value
          ? new Intl.DateTimeFormat(locale, { dateStyle: "long" }).format(value)
          : "Дата не выбрана"}
      </output>
    </p>
  );
}

const meta = {
  title: "Компоненты/Calendar",
  component: Calendar,
  tags: ["autodocs"],
  args: {
    value: new Date(2026, 10, 17),
    month: new Date(2026, 10, 1),
    onValueChange: fn(),
    onMonthChange: fn(),
    autoFocus: false,
  },
  argTypes: {
    value: {
      description: "Выбранная дата; null — без выбора.",
      table: { type: { summary: "Date | null" } },
    },
    onValueChange: {
      description: "Вызывается при выборе даты; обновите value.",
      table: { type: { summary: "(date: Date) => void" } },
    },
    month: {
      description: "Показанный месяц. Без пропса управляется автоматически.",
      table: { type: { summary: "Date" } },
    },
    onMonthChange: {
      description:
        "Первое число нового месяца; при заданном month обновите его.",
      table: { type: { summary: "(month: Date) => void" } },
    },
    minDate: {
      description: "Нижняя граница включительно, без учёта времени.",
      table: { type: { summary: "Date" } },
    },
    maxDate: {
      description: "Верхняя граница включительно, без учёта времени.",
      table: { type: { summary: "Date" } },
    },
    isDateDisabled: {
      description: "Запрещает выбор даты при true.",
      table: { type: { summary: "(date: Date) => boolean" } },
    },
    autoFocus: {
      description: "Фокус на дне при появлении календаря.",
      table: { defaultValue: { summary: "false" } },
    },
  },
  parameters: {
    controls: { disable: true },
    docs: {
      description: {
        component:
          "Выбор одной даты с листанием месяцев. Две темы и локали ru-RU, en-US, ar-EG (RTL).",
      },
      argTypes: {
        include: [
          "value",
          "onValueChange",
          "month",
          "onMonthChange",
          "minDate",
          "maxDate",
          "isDateDisabled",
          "autoFocus",
        ],
      },
    },
  },
  render: function CalendarStory() {
    const [args, updateArgs] = useArgs<CalendarProps>();

    return (
      <div className="storybook-calendar-example">
        <Calendar
          {...args}
          onValueChange={(date) => {
            args.onValueChange(date);
            updateArgs({ value: date });
          }}
          onMonthChange={(nextMonth) => {
            args.onMonthChange?.(nextMonth);
            updateArgs({ month: nextMonth });
          }}
        />
        <SelectedDate value={args.value} />
      </div>
    );
  },
} satisfies Meta<typeof Calendar>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Playground: Story = {
  name: "Выбор даты",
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

export const Empty: Story = {
  name: "Без выбранной даты",
  args: { value: null },
};

export const DateRange: Story = {
  name: "Ограничение диапазона",
  args: {
    minDate: new Date(2026, 10, 10),
    maxDate: new Date(2026, 11, 20),
  },
};

export const AutoFocus: Story = {
  name: "Автофокус при появлении",
  // На общей странице Docs автофокус прокручивал бы страницу к этой истории.
  tags: ["!autodocs"],
  args: { autoFocus: true },
};
