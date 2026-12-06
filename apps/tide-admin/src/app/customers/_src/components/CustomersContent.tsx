import { getCustomers } from "../apis/customers/customers.api";
import { CustomerSummary } from "./CustomerSummary";
import { CustomerTable } from "./CustomerTable";

/** 고객 요약 + 고객 표. 요청마다 읽으므로 `<Suspense>` 안에 둔다. */
export async function CustomersContent() {
  const { items } = await getCustomers();

  return (
    <div className="flex flex-col gap-6">
      <CustomerSummary customers={items} />
      <CustomerTable customers={items} />
    </div>
  );
}
