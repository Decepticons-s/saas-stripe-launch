import { render, screen, within } from "@testing-library/react";
import { describe, expect, test } from "vitest";
import Home from "./page";

describe("Home pricing", () => {
  test("renders Pro 5X, Pro 20X, and Cursor Ultra pricing cards", () => {
    render(<Home />);

    const pro5xCard = screen
      .getByRole("heading", { name: "Pro 5X" })
      .closest("article");
    const pro20xCard = screen
      .getByRole("heading", { name: "Pro 20X" })
      .closest("article");
    const cursorCard = screen
      .getByRole("heading", { name: "Cursor Ultra" })
      .closest("article");

    expect(pro5xCard).not.toBeNull();
    expect(pro20xCard).not.toBeNull();
    expect(cursorCard).not.toBeNull();
    expect(
      within(pro5xCard as HTMLElement).getByText("$120"),
    ).toBeInTheDocument();
    expect(
      within(pro20xCard as HTMLElement).getByText("$220"),
    ).toBeInTheDocument();
    expect(
      within(cursorCard as HTMLElement).getByText("$220"),
    ).toBeInTheDocument();
  });

  test("submits the selected plan from each pricing form", () => {
    render(<Home />);

    const pro5xForm = screen
      .getByRole("button", { name: /选择 Pro 5X/ })
      .closest("form");
    const pro20xForm = screen
      .getByRole("button", { name: /选择 Pro 20X/ })
      .closest("form");
    const cursorForm = screen
      .getByRole("button", { name: /选择 Cursor Ultra/ })
      .closest("form");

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
