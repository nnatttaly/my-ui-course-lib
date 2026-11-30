import type { Meta, StoryObj } from "@storybook/react-vite";
import { useArgs } from "storybook/preview-api";
import { fn } from "storybook/test";
import { useLocale } from "../../locale";
import { Calendar } from "./Calendar";
import type { CalendarProps } from "./Calendar.types";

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
  args: {
    value: new Date(2026, 10, 17),
    month: new Date(2026, 10, 1),
    onValueChange: fn(),
    onMonthChange: fn(),
    autoFocus: false,
  },
  parameters: { controls: { disable: true } },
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

export const Playground: Story = { name: "Выбор даты" };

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
  args: { autoFocus: true },
};
