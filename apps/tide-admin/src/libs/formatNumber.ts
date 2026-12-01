import { formatNumber as formatTideNumber } from "@tide-design/components";

/**
 * 개수 같은 숫자를 천 단위 구분해 쓴다. 예: `4,862`
 * tide 기본값은 묶음과 음수 부호가 없어 여기서 켠다. 소수는 셋째 자리까지 쓴다.
 */
export function formatNumber(value: number): string {
  return formatTideNumber(value, { groupStyle: 3, decimalPlaces: 3, allowNegative: true });
}
