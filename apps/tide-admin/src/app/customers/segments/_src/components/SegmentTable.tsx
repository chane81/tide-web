import {
  Card,
  Table,
  TableBody,
  TableHead,
  TableHeaderCell,
  TableRow,
} from "@tide-design/components";

import { SEGMENTS } from "../constants/segments";
import type { SegmentSummary } from "../libs/summarizeSegments";
import { SegmentRow } from "./SegmentRow";

export type SegmentTableProps =
  | { segments: SegmentSummary[]; loading?: false }
  | {
      segments?: never;
      /** 세그먼트 이름·설명은 그대로 두고 숫자 칸만 Skeleton으로 그린다. */
      loading: true;
    };

/** 세그먼트별 고객 수·비중·결제 금액 표 */
export function SegmentTable({ segments, loading }: SegmentTableProps) {
  return (
    <Card className="flex flex-col gap-4 p-5" aria-busy={loading || undefined}>
      <h2 className="text-heading-xs" id="segments-title">
        세그먼트별 현황
      </h2>
      <Table aria-labelledby="segments-title">
        <TableHead>
          <TableRow>
            <TableHeaderCell>세그먼트</TableHeaderCell>
            {/* 숫자 열 폭을 머리 칸에서 정한다. 내용 폭을 따르면 Skeleton에서 숫자로 바뀔 때 열이 움직인다. */}
            <TableHeaderCell className="w-20">고객 수</TableHeaderCell>
            <TableHeaderCell className="hidden md:table-cell">비중</TableHeaderCell>
            <TableHeaderCell className="hidden w-28 sm:table-cell">총 결제</TableHeaderCell>
            <TableHeaderCell className="hidden w-28 lg:table-cell">평균 결제</TableHeaderCell>
          </TableRow>
        </TableHead>
        <TableBody>
          {loading
            ? SEGMENTS.map((segment) => <SegmentRow key={segment.id} segment={segment} />)
            : segments.map((segment) => (
                <SegmentRow key={segment.id} segment={segment} stats={segment} />
              ))}
        </TableBody>
      </Table>
      {loading && <span className="sr-only">세그먼트 불러오는 중</span>}
    </Card>
  );
}
