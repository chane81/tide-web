import { CUSTOMER_SUMMARY_ITEMS } from "../constants/customerSummaryItems";
import { CustomerSummaryCard } from "./CustomerSummaryCard";

/** 고객 요약 네 칸 자리. 카드·아이콘·이름은 바로 보이고 값만 Skeleton이다. */
export function CustomerSummarySkeleton() {
  return (
    <section aria-label="고객 요약" className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
      {CUSTOMER_SUMMARY_ITEMS.map(({ key, ...item }) => (
        <CustomerSummaryCard key={key} {...item} loading />
      ))}
    </section>
  );
}
