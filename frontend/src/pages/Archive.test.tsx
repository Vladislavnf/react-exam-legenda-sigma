import { render, screen } from "@testing-library/react";
import "@testing-library/jest-dom";
import { describe, it, expect, vi } from "vitest";
import Archive from "./Archive";
import type { Task } from "../types/Task"; // <-- зміни шлях, якщо потрібно
import "@testing-library/jest-dom/vitest";
window.matchMedia =
  window.matchMedia ||
  (() =>
    ({
      matches: false,
      media: "",
      onchange: null,
      addListener: vi.fn(),
      removeListener: vi.fn(),
      addEventListener: vi.fn(),
      removeEventListener: vi.fn(),
      dispatchEvent: vi.fn(),
    }) as MediaQueryList);

const defaultSettings = {
  backgroundColor: "#ffffff",
  padding: 16,
  titleSize: 18,
  descriptionSize: 14,
  titleColor: "#000000",
  textColor: "#333333",
  tagColor: "#666666",
};

describe("Archive", () => {
  it("shows deleted task", () => {
    const mockTasks: Task[] = [
      {
        id: 1,
        title: "🍕pizza recipe🍕",
        description: "ingredients: ketchup, sausage, tomatoes, cheese",
        tags: ["sport"],
        status: "deleted",
        createdAt: new Date().toISOString(),
        updatedAt: new Date().toISOString(),
      },
    ];

    render(
      <Archive
        tasks={mockTasks}
        setTasks={vi.fn()}
        returnTask={vi.fn()}
        cardSettings={defaultSettings}
        language="ua"
      />
    );

    expect(screen.getByText(/pizza recipe/i)).toBeInTheDocument();
    expect(
      screen.getByText(/ingredients: ketchup, sausage, tomatoes, cheese/i)
    ).toBeInTheDocument();
  });
});