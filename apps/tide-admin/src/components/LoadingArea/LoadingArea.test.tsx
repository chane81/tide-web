import { render, screen } from "@testing-library/react";

import { LoadingArea } from "./LoadingArea";

describe("LoadingArea", () => {
  it("aria-busy와 기본 문구를 단다", () => {
    render(<LoadingArea data-testid="area" />);

    expect(screen.getByTestId("area")).toHaveAttribute("aria-busy", "true");
    expect(screen.getByText("불러오는 중")).toBeInTheDocument();
  });

  it("delayed일 때만 지연 class를 붙이고, 받은 className은 늘 붙인다", () => {
    const { rerender } = render(<LoadingArea data-testid="area" className="flex" />);
    expect(screen.getByTestId("area")).not.toHaveClass("loading-area-delayed");

    rerender(
      <LoadingArea data-testid="area" label="구매 내역 불러오는 중" className="flex" delayed />,
    );
    expect(screen.getByTestId("area")).toHaveClass("loading-area-delayed", "flex");
    expect(screen.getByText("구매 내역 불러오는 중")).toBeInTheDocument();
  });
});
