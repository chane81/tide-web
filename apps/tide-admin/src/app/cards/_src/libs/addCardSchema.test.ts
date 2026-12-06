import { createAddCardSchema } from "./addCardSchema";

const now = new Date(2026, 11, 7); // 2026-12
const schema = createAddCardSchema(now);
const valid = { nickname: "업무용", number: "4111111111111111", expiry: "1230", cvc: "123" };

function messageOf(values: Partial<typeof valid>): string | undefined {
  const result = schema.safeParse({ ...valid, ...values });
  return result.success ? undefined : result.error.issues[0]?.message;
}

describe("createAddCardSchema", () => {
  it("올바른 값은 통과한다", () => {
    expect(schema.safeParse(valid).success).toBe(true);
    expect(schema.safeParse({ ...valid, nickname: "" }).success).toBe(true);
  });

  it("카드 번호: 빈 칸, 16자리 미만, Luhn 실패를 구분한다", () => {
    expect(messageOf({ number: "" })).toBe("카드 번호를 입력하세요");
    expect(messageOf({ number: "411111111111" })).toBe("카드 번호 16자리를 모두 입력하세요");
    expect(messageOf({ number: "4111111111111112" })).toBe("카드 번호를 다시 확인하세요");
  });

  it("만료일: 이번 달은 통과하고 지난달·없는 달은 막는다", () => {
    expect(messageOf({ expiry: "1226" })).toBeUndefined();
    expect(messageOf({ expiry: "1126" })).toBe("만료일을 다시 확인하세요");
    expect(messageOf({ expiry: "1330" })).toBe("만료일을 다시 확인하세요");
    expect(messageOf({ expiry: "0030" })).toBe("만료일을 다시 확인하세요");
    expect(messageOf({ expiry: "12" })).toBe("만료일을 MM/YY로 입력하세요");
    expect(messageOf({ expiry: "" })).toBe("만료일을 입력하세요");
  });

  it("CVC: 3~4자리만 받는다", () => {
    expect(messageOf({ cvc: "1234" })).toBeUndefined();
    expect(messageOf({ cvc: "12" })).toBe("CVC 3~4자리를 입력하세요");
    expect(messageOf({ cvc: "" })).toBe("CVC를 입력하세요");
  });

  it("별칭은 20자까지", () => {
    expect(messageOf({ nickname: "가".repeat(21) })).toBe("별칭은 20자까지 입력할 수 있습니다");
  });
});
