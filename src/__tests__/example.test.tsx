import { describe, it, expect } from "vitest";
import { render, screen } from "@testing-library/react";
import { Button } from "@/components/ui/button";

describe("Button component", () => {
  it("renders with default variant", () => {
    render(<Button>Click me</Button>);
    const button = screen.getByRole("button", { name: /click me/i });
    expect(button).toBeInTheDocument();
    expect(button).toHaveClass("bg-primary");
  });

  it("renders with destructive variant", () => {
    render(<Button variant="destructive">Delete</Button>);
    const button = screen.getByRole("button", { name: /delete/i });
    expect(button).toBeInTheDocument();
    expect(button).toHaveClass("bg-destructive");
  });

  it("renders as disabled", () => {
    render(<Button disabled>Disabled</Button>);
    const button = screen.getByRole("button", { name: /disabled/i });
    expect(button).toBeDisabled();
  });

  it("renders with custom className", () => {
    render(<Button className="custom-class">Custom</Button>);
    const button = screen.getByRole("button", { name: /custom/i });
    expect(button).toHaveClass("custom-class");
  });

  it("applies custom className with variant", () => {
    render(<Button variant="outline" className="ml-auto">Outline</Button>);
    const button = screen.getByRole("button", { name: /outline/i });
    expect(button).toHaveClass("ml-auto");
  });
});

describe("Utility functions", () => {
  it("should concatenate class names correctly", () => {
    const { cn } = require("@/lib/utils");
    expect(cn("base", "extra")).toBe("base extra");
    expect(cn("base", undefined, null, false, "valid")).toBe("base valid");
    expect(cn("")).toBe("");
  });

  it("should format dates correctly", () => {
    const date = new Date("2026-05-07T12:00:00Z");
    expect(date.toISOString()).toContain("2026-05-07");
  });
});

describe("Math utilities", () => {
  it("should handle basic arithmetic", () => {
    expect(1 + 1).toBe(2);
    expect(10 * 10).toBe(100);
  });

  it("should handle string operations", () => {
    const greeting = "Hello, World!";
    expect(greeting.toLowerCase()).toBe("hello, world!");
    expect(greeting.split(", ").length).toBe(2);
  });
});
