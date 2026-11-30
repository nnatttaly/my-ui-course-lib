import { Button } from "../../src/components/Button";
import { ThemeProvider } from "../../src/theme";

export default function App() {
  return (
    <ThemeProvider defaultTheme="light">
      <Button
        variant="fill"
        size="m"
        onClick={() => console.log("Кнопка нажата")}
      >
        Сохранить
      </Button>
    </ThemeProvider>
  );
}
