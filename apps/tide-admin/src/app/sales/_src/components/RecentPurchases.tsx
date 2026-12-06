import { Card } from "@tide-design/components";
import { Suspense } from "react";

import { PurchaseList } from "./PurchaseList";
import { PurchaseListSkeleton } from "./PurchaseListSkeleton";

/** 최근 구매 활동 피드. 카드와 제목은 정적 셸에 들어가고 목록만 요청 때 스트리밍된다. */
export function RecentPurchases() {
  return (
    <Card
      render={<section aria-labelledby="recent-purchases-title" />}
      className="flex flex-col p-6 shadow-sm"
    >
      <h2 className="text-heading-sm" id="recent-purchases-title">
        최근 구매
      </h2>
      <Suspense fallback={<PurchaseListSkeleton />}>
        <PurchaseList />
      </Suspense>
    </Card>
  );
}
