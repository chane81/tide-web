import { getRecentPurchases } from "../apis/sales/sales.api";
import { PurchaseItem } from "./PurchaseItem";

/** 최근 구매 목록. 요청마다 읽으므로 `<Suspense>` 안에 둔다. */
export async function PurchaseList() {
  const { items, asOf } = await getRecentPurchases();
  const now = new Date(asOf).getTime();

  return (
    <ul className="divide-y divide-default">
      {items.map((purchase) => (
        <PurchaseItem key={purchase.id} purchase={purchase} now={now} />
      ))}
    </ul>
  );
}
