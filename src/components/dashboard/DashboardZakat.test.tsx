import { fireEvent, render, screen } from "@testing-library/react";
import { describe, expect, it } from "vitest";
import DashboardZakat from "./DashboardZakat";

describe("DashboardZakat", () => {
  it("menghitung 2,5% dari total aset yang diisi", () => {
    render(<DashboardZakat />);
    const inputs = screen.getAllByPlaceholderText("0.00");
    fireEvent.change(inputs[0], { target: { value: "10000" } });
    fireEvent.change(inputs[1], { target: { value: "30000" } });
    fireEvent.click(screen.getByRole("button", { name: "Calculate Zakat" }));

    expect(screen.getByText("$1000.00")).toBeInTheDocument();
    expect(screen.getByRole("button", { name: "Pay Zakat Now" })).toBeInTheDocument();
  });

  it("tidak menampilkan tombol bayar bila zakat 0", () => {
    render(<DashboardZakat />);
    fireEvent.click(screen.getByRole("button", { name: "Calculate Zakat" }));
    expect(screen.getByText("$0.00")).toBeInTheDocument();
    expect(screen.queryByRole("button", { name: "Pay Zakat Now" })).not.toBeInTheDocument();
  });
});
