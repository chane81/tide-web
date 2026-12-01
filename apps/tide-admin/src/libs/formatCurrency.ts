import { formatNumber } from "@tide-design/components";

// tide formatNumber에는 짧은 표기(`4.8만`)가 없어 Intl을 쓴다.
const compact = new Intl.NumberFormat("ko-KR", {
  style: "currency",
  currency: "USD",
  currencyDisplay: "narrowSymbol",
  notation: "compact",
  maximumFractionDigits: 1,
});

/** 달러 금액. 기본은 `$48,230`, `compact`면 `$4.8만`(차트 축 등 좁은 자리). */
export function formatCurrency(value: number, options: { compact?: boolean } = {}): string {
  if (options.compact) return compact.format(value);

  return formatNumber(value, {
    prefix: "$",
    groupStyle: 3,
    decimalPlaces: 0,
    allowNegative: true,
  });
}
