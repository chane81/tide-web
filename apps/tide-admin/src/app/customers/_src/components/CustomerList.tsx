import { getCustomers } from "../apis/customers/customers.api";
import { CustomerTable } from "./CustomerTable";

/** 고객 표. 요청마다 읽으므로 `<Suspense>` 안에 둔다. */
export async function CustomerList() {
  const { items } = await getCustomers();

  return <CustomerTable customers={items} />;
}
