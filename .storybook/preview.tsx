import type { Preview } from "@storybook/react-vite";
import { ThemeProvider } from "../src/theme";
import { arEG, enUS, LocaleContext, ruRU } from "../src/locale";
import "../src/index.css";
import "./preview.css";

const locales = { "ru-RU": ruRU, "en-US": enUS, "ar-EG": arEG };

const preview: Preview = {
  parameters: {
    layout: "fullscreen",
    controls: { expanded: true },
  },
  globalTypes: {
    theme: {
      description: "Тема компонентов",
      toolbar: {
        title: "Тема",
        icon: "circlehollow",
        dynamicTitle: true,
        items: [
          { value: "light", title: "Светлая" },
          { value: "dark", title: "Тёмная" },
        ],
      },
    },
    locale: {
      description: "Язык и направление текста",
      toolbar: {
        title: "Язык",
        icon: "globe",
        dynamicTitle: true,
        items: [
          { value: "ru-RU", title: "Русский" },
          { value: "en-US", title: "English" },
          { value: "ar-EG", title: "العربية" },
        ],
      },
    },
  },
  initialGlobals: { theme: "light", locale: "ru-RU" },
  decorators: [
    (Story, context) => {
      const theme = context.globals.theme === "dark" ? "dark" : "light";
      const locale =
        locales[context.globals.locale as keyof typeof locales] ?? ruRU;

      return (
        // defaultTheme применяется только при монтировании провайдера.
        <ThemeProvider key={theme} defaultTheme={theme}>
          <LocaleContext value={locale}>
            <div
              className="storybook-stage"
              dir={locale.dir}
              lang={locale.locale}
            >
              <Story />
            </div>
          </LocaleContext>
        </ThemeProvider>
      );
    },
  ],
};

export default preview;
