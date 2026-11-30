import { useState } from "react";
import { render, screen, within } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { expect, test, vi } from "vitest";
import { Calendar } from "../src/components/Calendar";
import { LocaleContext, ruRU } from "../src/locale";
import { ThemeProvider } from "../src/theme";

test("после перехода из ноября в декабрь передаёт в колбэк 15 декабря того же года", async () => {
  const user = userEvent.setup();
  const onValueChange = vi.fn();
  const onMonthChange = vi.fn();

  function CalendarExample() {
    const [value, setValue] = useState<Date | null>(new Date(2026, 10, 17));

    return (
      <Calendar
        value={value}
        onValueChange={(date) => {
          onValueChange(date);
          setValue(date);
        }}
        onMonthChange={onMonthChange}
      />
    );
  }

  render(
    <ThemeProvider>
      <LocaleContext value={ruRU}>
        <CalendarExample />
      </LocaleContext>
    </ThemeProvider>,
  );

  expect(
    screen.getByRole("heading", { name: "Ноябрь 2026" }),
  ).toBeInTheDocument();

  await user.click(screen.getByRole("button", { name: "Следующий месяц" }));

  const grid = screen.getByRole("grid", { name: "Декабрь 2026" });
  expect(onMonthChange).toHaveBeenCalledTimes(1);
  expect(onMonthChange).toHaveBeenCalledWith(new Date(2026, 11, 1));
  expect(onValueChange).not.toHaveBeenCalled();
  expect(screen.getByText("17 ноября 2026")).toBeInTheDocument();

  await user.click(
    within(grid).getByRole("button", { name: /15 декабря 2026/ }),
  );

  expect(onValueChange).toHaveBeenCalledTimes(1);
  expect(onValueChange).toHaveBeenCalledWith(new Date(2026, 11, 15));
  expect(
    within(grid).getByRole("gridcell", { selected: true }),
  ).toHaveTextContent(/^15$/);
  expect(screen.getByText("15 декабря 2026")).toBeInTheDocument();
});
