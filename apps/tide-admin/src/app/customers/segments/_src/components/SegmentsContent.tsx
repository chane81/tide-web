import { getCustomers } from "../../../_src/apis/customers/customers.api";
import { summarizeSegments } from "../libs/summarizeSegments";
import { SegmentTable } from "./SegmentTable";

/** 세그먼트 표. 고객 목록을 요청마다 읽으므로 `<Suspense>` 안에 둔다. */
export async function SegmentsContent() {
  const { items } = await getCustomers();

  return <SegmentTable segments={summarizeSegments(items)} />;
}
