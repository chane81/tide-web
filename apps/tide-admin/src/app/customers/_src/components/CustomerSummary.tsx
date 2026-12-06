import { formatCurrency } from "@/libs/formatCurrency";
import { formatNumber } from "@/libs/formatNumber";
import { formatPercent } from "@/libs/formatPercent";

import { getCustomerSummary } from "../apis/customers/customers.api";
import type { CustomerSummaryKey } from "../constants/customerSummaryItems";
import { CUSTOMER_SUMMARY_ITEMS } from "../constants/customerSummaryItems";
import { CustomerSummaryCard } from "./CustomerSummaryCard";

/** 고객 표 위 요약 지표 네 칸: 전체 고객, 활성, 휴면, 총 결제 금액. 요청마다 읽으므로 `<Suspense>` 안에 둔다. */
export async function CustomerSummary() {
  const summary = await getCustomerSummary();
  const share = (count: number) =>
    `전체의 ${formatPercent(summary.total === 0 ? 0 : count / summary.total)}`;

  const content: Record<CustomerSummaryKey, { value: string; hint: string }> = {
    total: {
      value: `${formatNumber(summary.total)}명`,
      hint: `이탈 ${formatNumber(summary.byStatus.churned)}명 포함`,
    },
    active: {
      value: `${formatNumber(summary.byStatus.active)}명`,
      hint: share(summary.byStatus.active),
    },
    dormant: {
      value: `${formatNumber(summary.byStatus.dormant)}명`,
      hint: share(summary.byStatus.dormant),
    },
    spent: {
      value: formatCurrency(summary.totalSpent),
      hint: `1인 평균 ${formatCurrency(summary.averageSpent)}`,
    },
  };

  return (
    <section aria-label="고객 요약" className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
      {CUSTOMER_SUMMARY_ITEMS.map(({ key, ...item }) => (
        <CustomerSummaryCard key={key} {...item} {...content[key]} />
      ))}
    </section>
  );
}
