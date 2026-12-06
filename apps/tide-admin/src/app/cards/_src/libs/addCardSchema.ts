import { z } from "zod";

/** 카드 번호 끝자리 검사(Luhn). 오타 한 자리나 이웃한 두 자리가 바뀐 번호를 거른다. */
function passesLuhn(digits: string): boolean {
  let sum = 0;
  for (let i = 0; i < digits.length; i += 1) {
    let n = Number(digits[digits.length - 1 - i]);
    if (i % 2 === 1) {
      n *= 2;
      if (n > 9) n -= 9;
    }
    sum += n;
  }
  return sum % 10 === 0;
}

/** `MMYY` 숫자 문자열이 `now`가 속한 달이나 그 뒤인지. 달이 01~12가 아니면 `false`. */
function isValidExpiry(digits: string, now: Date): boolean {
  const month = Number(digits.slice(0, 2));
  const year = 2000 + Number(digits.slice(2, 4));
  if (month < 1 || month > 12) return false;
  return year * 12 + month >= now.getFullYear() * 12 + now.getMonth() + 1;
}

/**
 * 「카드 추가」 폼 검증 스키마. 값은 `NumberFormatInput`의 `digits`(숫자만)다.
 * 만료일이 지났는지는 `now` 기준이라 스키마를 그때그때 만든다.
 */
export function createAddCardSchema(now: Date) {
  return z.object({
    nickname: z.string().trim().max(20, "별칭은 20자까지 입력할 수 있습니다"),
    number: z
      .string()
      .min(1, "카드 번호를 입력하세요")
      .length(16, "카드 번호 16자리를 모두 입력하세요")
      .refine(passesLuhn, "카드 번호를 다시 확인하세요"),
    expiry: z
      .string()
      .min(1, "만료일을 입력하세요")
      .length(4, "만료일을 MM/YY로 입력하세요")
      .refine((digits) => isValidExpiry(digits, now), "만료일을 다시 확인하세요"),
    cvc: z
      .string()
      .min(1, "CVC를 입력하세요")
      .regex(/^\d{3,4}$/, "CVC 3~4자리를 입력하세요"),
  });
}

export type AddCardValues = z.infer<ReturnType<typeof createAddCardSchema>>;
