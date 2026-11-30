import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { describe, expect, test, vi } from "vitest";
import { Button } from "../src/components/Button";
import { ThemeProvider } from "../src/theme";

describe("Компонент Button", () => {
  test("вызывает onClick при клике по доступной кнопке", async () => {
    const user = userEvent.setup();
    const onClick = vi.fn();
    render(
      <ThemeProvider>
        <Button onClick={onClick}>Нажать</Button>
      </ThemeProvider>,
    );

    await user.click(screen.getByRole("button", { name: "Нажать" }));

    expect(onClick).toHaveBeenCalledTimes(1);
  });

  test("не вызывает onClick при клике по отключённой кнопке", async () => {
    const user = userEvent.setup();
    const onClick = vi.fn();
    render(
      <ThemeProvider>
        <Button disabled onClick={onClick}>
          Нажать
        </Button>
      </ThemeProvider>,
    );
    const button = screen.getByRole("button", { name: "Нажать" });

    expect(button).toBeDisabled();
    await user.click(button);

    expect(onClick).not.toHaveBeenCalled();
  });
});
