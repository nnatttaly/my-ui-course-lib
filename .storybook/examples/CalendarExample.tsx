import { useState } from "react";
import { Calendar } from "../../src/components/Calendar";
import { LocaleContext, ruRU } from "../../src/locale";
import { ThemeProvider } from "../../src/theme";

export default function App() {
  const [date, setDate] = useState<Date | null>(new Date(2026, 10, 17));

  return (
    <ThemeProvider defaultTheme="light">
      <LocaleContext value={ruRU}>
        <Calendar value={date} onValueChange={setDate} />
        <p>
          Выбранная дата:{" "}
          {date
            ? new Intl.DateTimeFormat(ruRU.locale, {
                dateStyle: "long",
              }).format(date)
            : "Дата не выбрана"}
        </p>
      </LocaleContext>
    </ThemeProvider>
  );
}
