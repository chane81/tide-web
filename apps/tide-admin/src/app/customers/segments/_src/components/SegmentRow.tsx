import { Badge, Progress, Skeleton, TableCell, TableRow } from "@tide-design/components";
import type { ReactNode } from "react";

import { SkeletonText } from "@/components/SkeletonText";
import { formatCurrency } from "@/libs/formatCurrency";
import { formatNumber } from "@/libs/formatNumber";
import { formatPercent } from "@/libs/formatPercent";

import type { Segment } from "../constants/segments";
import type { SegmentSummary } from "../libs/summarizeSegments";

export interface SegmentRowProps {
  segment: Segment;
  /** 집계 값. 없으면 숫자 칸만 Skeleton으로 그린다. */
  stats?: Pick<SegmentSummary, "count" | "share" | "totalSpent" | "averageSpent">;
}

/** 세그먼트 한 줄: 이름·설명, 고객 수, 비중, 총·평균 결제 */
export function SegmentRow({ segment, stats }: SegmentRowProps) {
  const value = (render: (s: NonNullable<SegmentRowProps["stats"]>) => ReactNode, width: string) =>
    stats ? render(stats) : <SkeletonText className={width} />;

  return (
    <TableRow>
      <TableCell>
        <div className="flex flex-col items-start gap-1">
          <Badge size="sm" color={segment.color}>
            {segment.label}
          </Badge>
          <span className="text-body-sm text-muted">{segment.description}</span>
        </div>
      </TableCell>
      <TableCell>{value((s) => `${formatNumber(s.count)}명`, "w-10")}</TableCell>
      <TableCell className="hidden md:table-cell">
        <div className="flex min-w-32 items-center gap-3">
          {stats ? (
            <Progress
              aria-label={`${segment.label} 비중`}
              value={stats.share * 100}
              size="sm"
              color={segment.color}
              className="flex-1"
            />
          ) : (
            <Skeleton variant="rect" aria-hidden className="h-1.5 flex-1 rounded-full" />
          )}
          <span className="w-12 text-end text-body-sm text-muted">
            {value((s) => formatPercent(s.share), "ms-auto w-10")}
          </span>
        </div>
      </TableCell>
      <TableCell className="hidden sm:table-cell">
        {value((s) => formatCurrency(s.totalSpent), "w-16")}
      </TableCell>
      <TableCell className="hidden lg:table-cell">
        {value((s) => formatCurrency(s.averageSpent), "w-14")}
      </TableCell>
    </TableRow>
  );
}
