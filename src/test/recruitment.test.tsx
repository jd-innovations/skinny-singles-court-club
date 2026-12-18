import { fireEvent, render, screen, within } from "@testing-library/react";
import { describe, expect, it } from "vitest";

import { Recruitment } from "@/components/site/recruitment";

describe("recruitment activity", () => {
  it("requires at least one recruitment role", () => {
    render(<Recruitment />);

    fireEvent.change(screen.getByLabelText("Contact or venue name"), {
      target: { value: "Test Contact" },
    });
    fireEvent.change(screen.getByLabelText("Email"), {
      target: { value: "test@example.com" },
    });
    fireEvent.change(screen.getByLabelText("City / area"), {
      target: { value: "Austin, TX" },
    });
    fireEvent.click(screen.getByRole("button", { name: "Add to board" }));

    expect(screen.getByRole("alert")).toHaveTextContent("Choose at least one role");
  });

  it("captures a director who also wants to play and updates their status", () => {
    render(<Recruitment />);

    fireEvent.click(screen.getByRole("checkbox", { name: /^Player/ }));
    fireEvent.click(screen.getByRole("checkbox", { name: /^Tournament director/ }));
    fireEvent.change(screen.getByLabelText("Contact or venue name"), {
      target: { value: "Jordan Reyes" },
    });
    fireEvent.change(screen.getByLabelText("Email"), {
      target: { value: "jordan@example.com" },
    });
    fireEvent.change(screen.getByLabelText("City / area"), {
      target: { value: "Denver, CO" },
    });
    fireEvent.change(screen.getByLabelText("Playing level"), { target: { value: "4.5+" } });
    fireEvent.change(screen.getByLabelText("Directing experience"), {
      target: { value: "Directed local events" },
    });
    fireEvent.click(screen.getByRole("button", { name: "Add to board" }));

    const heading = screen.getByRole("heading", { name: "Jordan Reyes" });
    const card = heading.closest("li");
    expect(card).not.toBeNull();
    if (!card) throw new Error("Recruitment card not found");
    expect(within(card).getByText("Player · 4.5+")).toBeInTheDocument();
    expect(within(card).getByText("Director · Directed local events")).toBeInTheDocument();
    expect(screen.getByRole("status")).toHaveTextContent(
      "Jordan Reyes added to this session's recruitment board.",
    );

    const status = screen.getByLabelText("Recruitment status for Jordan Reyes");
    fireEvent.change(status, { target: { value: "Contacted" } });
    expect(status).toHaveValue("Contacted");
    expect(screen.getByText("Marked contacted just now")).toBeInTheDocument();
  });
});
