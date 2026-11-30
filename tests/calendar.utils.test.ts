import { describe, expect, test } from "vitest";
import {
  addDays,
  addMonths,
  clampDate,
  getMonthWeeks,
  isOutsideRange,
  startOfDay,
  startOfMonth,
} from "../src/components/Calendar/Calendar.utils";

describe("Сетка месяца (getMonthWeeks)", () => {
  test.each([
    { year: 2025, days: 28 },
    { year: 2024, days: 29 },
  ])("включает все дни февраля $year года: $days", ({ year, days }) => {
    const weeks = getMonthWeeks(new Date(year, 1, 1), 1);
    const dates = weeks.flat().filter((date) => date !== null);

    expect(dates).toEqual(
      Array.from({ length: days }, (_, index) => new Date(year, 1, index + 1)),
    );
    expect(weeks.every((week) => week.length === 7)).toBe(true);
  });

  test("оставляет пустые ячейки соседних месяцев в первой и последней неделях", () => {
    const weeks = getMonthWeeks(new Date(2026, 10, 1), 1);

    expect(weeks).toHaveLength(6);
    expect(weeks[0]).toEqual([
      null,
      null,
      null,
      null,
      null,
      null,
      new Date(2026, 10, 1),
    ]);
    expect(weeks.at(-1)).toEqual([
      new Date(2026, 10, 30),
      null,
      null,
      null,
      null,
      null,
      null,
    ]);
  });

  test.each([
    { firstDayOfWeek: 1, offset: 6, rows: 6 },
    { firstDayOfWeek: 0, offset: 0, rows: 5 },
    { firstDayOfWeek: 6, offset: 1, rows: 5 },
  ])(
    "учитывает первый день недели с индексом $firstDayOfWeek",
    ({ firstDayOfWeek, offset, rows }) => {
      const weeks = getMonthWeeks(new Date(2026, 10, 17), firstDayOfWeek);

      expect(weeks).toHaveLength(rows);
      expect(weeks[0].findIndex((date) => date !== null)).toBe(offset);
      expect(weeks.flat().filter((date) => date !== null)).toEqual(
        Array.from({ length: 30 }, (_, index) => new Date(2026, 10, index + 1)),
      );
    },
  );

  test("размещает февраль 2021 года ровно в четырёх неделях", () => {
    const weeks = getMonthWeeks(new Date(2021, 1, 1), 1);

    expect(weeks).toHaveLength(4);
    expect(weeks.flat()).not.toContain(null);
  });
});

test("сдвиг месяца учитывает смену года и последний день месяца", () => {
  expect(addMonths(new Date(2026, 11, 31), 1)).toEqual(new Date(2027, 0, 31));
  expect(addMonths(new Date(2024, 1, 29), 12)).toEqual(new Date(2025, 1, 28));
  expect(addMonths(new Date(2026, 0, 31), 1)).toEqual(new Date(2026, 1, 28));
});

test("включает обе границы диапазона независимо от времени суток", () => {
  const min = new Date(2026, 10, 10, 18);
  const max = new Date(2026, 10, 20, 3);

  expect(isOutsideRange(new Date(2026, 10, 10), min, max)).toBe(false);
  expect(isOutsideRange(new Date(2026, 10, 20, 23), min, max)).toBe(false);
  expect(isOutsideRange(new Date(2026, 10, 9), min, max)).toBe(true);
  expect(isOutsideRange(new Date(2026, 10, 21), min, max)).toBe(true);
  expect(clampDate(new Date(2026, 9, 1), min, max)).toEqual(
    new Date(2026, 10, 10),
  );
  expect(clampDate(new Date(2026, 11, 1), min, max)).toEqual(
    new Date(2026, 10, 20),
  );
});

test("вычисления сохраняют локальные даты при переходах на летнее и зимнее время", () => {
  for (const [month, day] of [
    [2, 8],
    [10, 1],
  ]) {
    const date = new Date(2026, month, day, 17);
    const next = addDays(date, 1);

    expect(next).toEqual(new Date(2026, month, day + 1));
    expect(date.getHours()).toBe(17);
    expect(startOfMonth(date)).toEqual(new Date(2026, month, 1));
    expect(startOfDay(date)).toEqual(new Date(2026, month, day));
  }
});
