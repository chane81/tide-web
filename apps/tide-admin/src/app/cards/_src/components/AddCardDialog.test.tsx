import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";

import { ToastRegion } from "@tide-design/components";
import { toasts } from "@/libs/toasts";

import { AddCardDialog } from "./AddCardDialog";

afterEach(() => {
  toasts.clear();
});

describe("AddCardDialog", () => {
  it("「카드 추가」로 열고 취소로 닫는다", async () => {
    const user = userEvent.setup();
    render(<AddCardDialog />);

    await user.click(screen.getByRole("button", { name: "카드 추가" }));
    expect(screen.getByRole("dialog", { name: "카드 추가" })).toBeInTheDocument();

    await user.click(screen.getByRole("button", { name: "취소" }));
    expect(screen.queryByRole("dialog")).not.toBeInTheDocument();
  });

  it("카드 번호·만료일·CVC는 숫자만 받아 틀에 맞춘다", async () => {
    const user = userEvent.setup();
    render(<AddCardDialog />);

    await user.click(screen.getByRole("button", { name: "카드 추가" }));
    const number = screen.getByLabelText(/카드 번호/);
    const expiry = screen.getByLabelText(/만료일/);
    const cvc = screen.getByLabelText(/CVC/);
    await user.type(number, "4111a1111111111119");
    await user.type(expiry, "0130");
    await user.type(cvc, "012");

    expect(number).toHaveValue("4111 1111 1111 1111");
    expect(expiry).toHaveValue("01/30");
    expect(cvc).toHaveValue("012");
  });

  it("입력해 추가하면 닫히고 완료 Toast가 뜬다", async () => {
    const user = userEvent.setup();
    render(
      <>
        <AddCardDialog />
        <ToastRegion queue={toasts} />
      </>,
    );

    await user.click(screen.getByRole("button", { name: "카드 추가" }));
    await user.type(screen.getByLabelText("카드 별칭"), "생활비");
    await user.type(screen.getByLabelText(/카드 번호/), "4111111111111111");
    await user.type(screen.getByLabelText(/만료일/), "12/30");
    await user.type(screen.getByLabelText(/CVC/), "123");
    await user.click(screen.getByRole("button", { name: "추가" }));

    expect(screen.queryByRole("dialog")).not.toBeInTheDocument();
    expect(await screen.findByText("카드를 추가했습니다")).toBeInTheDocument();
    expect(screen.getByText(/생활비/)).toBeInTheDocument();
  });

  it("비워 두고 추가하면 브라우저 말풍선 대신 칸 아래에 오류를 보이고 첫 칸으로 간다", async () => {
    const user = userEvent.setup();
    render(<AddCardDialog />);

    await user.click(screen.getByRole("button", { name: "카드 추가" }));
    await user.click(screen.getByRole("button", { name: "추가" }));

    const number = screen.getByLabelText(/카드 번호/);
    expect(await screen.findByText("카드 번호를 입력하세요")).toBeInTheDocument();
    expect(screen.getByText("만료일을 입력하세요")).toBeInTheDocument();
    expect(screen.getByText("CVC를 입력하세요")).toBeInTheDocument();
    expect(number).toHaveAttribute("aria-invalid", "true");
    expect(number).toHaveAccessibleDescription(/카드 번호를 입력하세요/);
    expect(number).toHaveFocus();
    expect(screen.getByRole("dialog")).toBeInTheDocument();
  });

  it("오류가 난 뒤 고쳐 치면 그 칸 오류가 바로 사라진다", async () => {
    const user = userEvent.setup();
    render(<AddCardDialog />);

    await user.click(screen.getByRole("button", { name: "카드 추가" }));
    await user.type(screen.getByLabelText(/카드 번호/), "4111");
    await user.click(screen.getByRole("button", { name: "추가" }));
    expect(await screen.findByText("카드 번호 16자리를 모두 입력하세요")).toBeInTheDocument();

    await user.type(screen.getByLabelText(/카드 번호/), "111111111111");
    expect(screen.queryByText("카드 번호 16자리를 모두 입력하세요")).not.toBeInTheDocument();
  });

  it("다시 열면 지난 입력과 오류가 비어 있다", async () => {
    const user = userEvent.setup();
    render(<AddCardDialog />);

    await user.click(screen.getByRole("button", { name: "카드 추가" }));
    await user.type(screen.getByLabelText(/카드 번호/), "4111");
    await user.click(screen.getByRole("button", { name: "추가" }));
    await screen.findByText("카드 번호 16자리를 모두 입력하세요");
    await user.click(screen.getByRole("button", { name: "취소" }));

    await user.click(screen.getByRole("button", { name: "카드 추가" }));
    expect(screen.getByLabelText(/카드 번호/)).toHaveValue("");
    expect(screen.queryByText("카드 번호 16자리를 모두 입력하세요")).not.toBeInTheDocument();
  });
});
