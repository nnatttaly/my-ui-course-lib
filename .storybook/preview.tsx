import type { Preview } from "@storybook/react-vite";
import {
  ArgTypes,
  Description,
  Primary,
  Stories,
  Title,
} from "@storybook/addon-docs/blocks";
import { ThemeProvider } from "../src/theme";
import { arEG, enUS, LocaleContext, ruRU } from "../src/locale";
import "../src/index.css";
import "./preview.css";

const locales = { "ru-RU": ruRU, "en-US": enUS, "ar-EG": arEG };

const preview: Preview = {
  parameters: {
    layout: "fullscreen",
    controls: { expanded: true },
    docs: {
      page: () => (
        <>
          <Title />
          <Description />
          <h2>Пример использования</h2>
          <p>Код примера можно целиком вставить в src/App.tsx.</p>
          <Primary />
          <h2>Основные пропсы</h2>
          <ArgTypes />
          <Stories title="Другие примеры" includePrimary={false} />
        </>
      ),
    },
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
        <ThemeProvider
          key={theme}
          defaultTheme={theme}
          className={
            context.viewMode === "docs" ? "storybook-docs-theme" : undefined
          }
        >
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
