import { render, screen, within } from "@testing-library/react";
import { describe, expect, test } from "vitest";
import Home from "./page";

describe("Home pricing", () => {
  test("renders all four pricing cards with correct prices", () => {
    render(<Home />);

    const plusCard = screen
      .getByRole("heading", { name: "Plus" })
      .closest("article");
    const pro5xCard = screen
      .getByRole("heading", { name: "Pro 5X" })
      .closest("article");
    const pro20xCard = screen
      .getByRole("heading", { name: "Pro 20X" })
      .closest("article");
    const cursorCard = screen
      .getByRole("heading", { name: "Cursor Ultra" })
      .closest("article");

    expect(plusCard).not.toBeNull();
    expect(pro5xCard).not.toBeNull();
    expect(pro20xCard).not.toBeNull();
    expect(cursorCard).not.toBeNull();
    expect(
      within(plusCard as HTMLElement).getByText("$22"),
    ).toBeInTheDocument();
    expect(
      within(pro5xCard as HTMLElement).getByText("$210"),
    ).toBeInTheDocument();
    expect(
      within(pro20xCard as HTMLElement).getByText("$210"),
    ).toBeInTheDocument();
    expect(
      within(cursorCard as HTMLElement).getByText("$210"),
    ).toBeInTheDocument();
  });

  test("submits the selected plan from each pricing form", () => {
    render(<Home />);

    const plusForm = screen
      .getByRole("button", { name: /选择 Plus/ })
      .closest("form");
    const pro5xForm = screen
      .getByRole("button", { name: /选择 Pro 5X/ })
      .closest("form");
    const pro20xForm = screen
      .getByRole("button", { name: /选择 Pro 20X/ })
      .closest("form");
    const cursorForm = screen
      .getByRole("button", { name: /选择 Cursor Ultra/ })
      .closest("form");

    expect(plusForm?.querySelector('input[name="plan"]')).toHaveAttribute(
      "value",
      "plus",
    );
    expect(pro5xForm?.querySelector('input[name="plan"]')).toHaveAttribute(
      "value",
      "pro5x",
    );
    expect(pro20xForm?.querySelector('input[name="plan"]')).toHaveAttribute(
      "value",
      "pro20x",
    );
    expect(cursorForm?.querySelector('input[name="plan"]')).toHaveAttribute(
      "value",
      "cursorultra",
    );
  });
});
