import { render, screen } from "@testing-library/react";
import { describe, expect, it } from "vitest";
import Header from "./Header";

describe("Header", () => {
  it("renders correctly without crashing", () => {
    render(<Header />);

    expect(screen.getByRole("Header")).toBeInTheDocument();
  });

  it("renders the title correctly", () => {
    render(<Header />);

    expect(screen.getByText("Job Applications")).toBeInTheDocument();
  });

  it("renders the description correctly", () => {
    render(<Header />);

    expect(
      screen.getByText("Simple tracking of my job applications"),
    ).toBeInTheDocument();
  });
});
