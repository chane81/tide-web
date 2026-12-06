import { render, screen } from "@testing-library/react";

import { LoadingArea } from "./LoadingArea";

describe("LoadingArea", () => {
  it("aria-busy와 기본 문구를 단다", () => {
    render(<LoadingArea data-testid="area" />);

    expect(screen.getByTestId("area")).toHaveAttribute("aria-busy", "true");
    expect(screen.getByText("불러오는 중")).toBeInTheDocument();
  });

  it("지연 class를 지키면서 받은 className을 붙인다", () => {
    render(<LoadingArea data-testid="area" label="구매 내역 불러오는 중" className="flex" />);

    expect(screen.getByTestId("area")).toHaveClass("loading-area", "flex");
    expect(screen.getByText("구매 내역 불러오는 중")).toBeInTheDocument();
  });
});
