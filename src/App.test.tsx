import { render, screen, within } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { afterEach, describe, expect, it, vi } from "vitest";
import App from "./App";
import * as storage from "./lib/storage";

describe("App", () => {
  afterEach(() => {
    vi.restoreAllMocks();
    vi.unstubAllGlobals();
  });

  it("renders correctly without crashing", () => {
    render(<App />);

    expect(screen.getByRole("App")).toBeInTheDocument();
  });

  it("renders no applications message when there are no applications", () => {
    vi.spyOn(storage, "getItem").mockImplementation((key) => {
      if (key === "applications") return JSON.stringify([]);
      return null;
    });

    render(<App />);

    expect(screen.getByText("No applications yet")).toBeInTheDocument();
  });

  it("adds an application and shows it in the list", async () => {
    vi.spyOn(storage, "getItem").mockImplementation((key) => {
      if (key === "applications") return JSON.stringify([]);
      return null;
    });

    vi.stubGlobal("crypto", { randomUUID: () => "test-id" } as unknown);

    const user = userEvent.setup();
    render(<App />);

    await user.type(screen.getByPlaceholderText("Company"), "Google");
    await user.type(screen.getByPlaceholderText("Role"), "Frontend Developer");

    const addAppBtnName = /add application/i;

    const form = screen
      .getByRole("button", { name: addAppBtnName })
      .closest("form")!;
    await user.click(within(form).getByRole("combobox"));
    await user.click(await screen.findByRole("option", { name: "Applied" }));

    await user.click(screen.getByRole("button", { name: addAppBtnName }));

    expect(screen.queryByText("No applications yet")).not.toBeInTheDocument();

    const row = screen.getByRole("row", {
      name: /Google.*Frontend Developer.*Applied/i,
    });
    expect(row).toBeInTheDocument();
  });

  it("filters applications by status and shows the correct applications", async () => {
    vi.spyOn(storage, "getItem").mockImplementation((key) => {
      if (key === "applications")
        return JSON.stringify([
          {
            id: "test-id",
            company: "Google",
            role: "Frontend Developer",
            status: "applied",
          },
          {
            id: "test-id-2",
            company: "Microsoft",
            role: "Backend Developer",
            status: "interview",
          },
          {
            id: "test-id-3",
            company: "Amazon",
            role: "Full Stack Developer",
            status: "offer",
          },
          {
            id: "test-id-4",
            company: "Apple",
            role: "Software Engineer",
            status: "rejected",
          },
          {
            id: "test-id-5",
            company: "Facebook",
            role: "Frontend Developer",
            status: "applied",
          },
          {
            id: "test-id-6",
            company: "Twitter",
            role: "Backend Developer",
            status: "interview",
          },
          {
            id: "test-id-7",
            company: "LinkedIn",
            role: "Full Stack Developer",
            status: "offer",
          },
          {
            id: "test-id-8",
            company: "Instagram",
            role: "Software Engineer",
            status: "rejected",
          },
        ]);
      return null;
    });

    const user = userEvent.setup();
    render(<App />);

    const filter = screen.getByRole("filter-by-status");

    // INTERVIEW FILTER
    await user.click(within(filter).getByRole("combobox"));
    await user.click(screen.getByRole("option", { name: "Interview" }));

    expect(
      screen.getByRole("row", {
        name: /Microsoft.*Backend Developer.*Interview/i,
      }),
    ).toBeInTheDocument();
    expect(
      screen.getByRole("row", {
        name: /Twitter.*Backend Developer.*Interview/i,
      }),
    ).toBeInTheDocument();
    expect(
      screen.queryByRole("row", {
        name: /Google.*Frontend Developer.*Applied/i,
      }),
    ).not.toBeInTheDocument();
    expect(
      screen.queryByRole("row", {
        name: /Amazon.*Full Stack Developer.*Offer/i,
      }),
    ).not.toBeInTheDocument();
    expect(
      screen.queryByRole("row", {
        name: /Apple.*Software Engineer.*Rejected/i,
      }),
    ).not.toBeInTheDocument();

    // ALL FILTER
    await user.click(within(filter).getByRole("combobox"));
    await user.click(screen.getByRole("option", { name: "All" }));

    const rows = screen.getAllByRole("row");
    expect(rows).toHaveLength(9);
  });

  it("deletes an application and shows No applications yet message", async () => {
    vi.spyOn(storage, "getItem").mockImplementation((key) => {
      if (key === "applications")
        return JSON.stringify([
          {
            id: "test-id",
            company: "Google",
            role: "Frontend Developer",
            status: "applied",
          },
        ]);
      return null;
    });

    const user = userEvent.setup();
    render(<App />);

    const row = screen.getByRole("row", {
      name: /Google.*Frontend Developer.*Applied/i,
    });
    expect(row).toBeInTheDocument();

    vi.spyOn(window, "confirm").mockImplementation(() => true);
    await user.click(within(row).getByRole("button", { name: /delete/i }));
    expect(row).not.toBeInTheDocument();
    expect(screen.getByText("No applications yet")).toBeInTheDocument();
  });
});
