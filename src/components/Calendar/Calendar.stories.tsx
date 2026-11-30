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
      description: "Выбранная дата или null. Значением управляет родитель.",
      table: { type: { summary: "Date | null" } },
    },
    onValueChange: {
      description:
        "Получает выбранную дату. Передайте её в состояние родителя.",
      table: { type: { summary: "(date: Date) => void" } },
    },
    month: {
      description:
        "Показанный месяц. Без пропса календарь управляет им сам, начиная с value или сегодняшней даты.",
      table: { type: { summary: "Date" } },
    },
    onMonthChange: {
      description:
        "Вызывается при смене показанного месяца и получает его первое число. При переданном month обновляйте его здесь.",
      table: { type: { summary: "(month: Date) => void" } },
    },
    minDate: {
      description:
        "Минимальная доступная дата включительно. Время суток не учитывается.",
      table: { type: { summary: "Date" } },
    },
    maxDate: {
      description:
        "Максимальная доступная дата включительно. Время суток не учитывается.",
      table: { type: { summary: "Date" } },
    },
    isDateDisabled: {
      description: "Дополнительно запрещает выбор дня, если возвращает true.",
      table: { type: { summary: "(date: Date) => boolean" } },
    },
    autoFocus: {
      description:
        "Устанавливает фокус на день при первом появлении календаря.",
      table: { defaultValue: { summary: "false" } },
    },
  },
  parameters: {
    controls: { disable: true },
    docs: {
      description: {
        component:
          "Календарь для выбора одной даты с листанием месяцев и кнопкой «Сегодня». " +
          "Листание не меняет выбранную дату. ThemeProvider задаёт светлую или тёмную тему, " +
          "LocaleContext — язык, начало недели и направление текста. Доступны ruRU, enUS и arEG (RTL). " +
          "С клавиатуры: стрелки перемещают фокус, Enter или пробел выбирают день.",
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
