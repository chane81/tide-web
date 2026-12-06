import { Card, type Color } from "@tide-design/components";
import type { ReactNode } from "react";

import { LoadingArea } from "@/components/LoadingArea";
import { SkeletonText } from "@/components/SkeletonText";

type CustomerSummaryCardContent =
  | {
      value: string;
      /** 값 아래 보조 설명(「전체의 62%」 등) */
      hint: string;
      loading?: false;
    }
  | {
      value?: never;
      hint?: never;
      /** 값·보조 설명 자리만 Skeleton으로 그린다. 카드·아이콘·이름은 그대로 보인다. */
      loading: true;
    };

export type CustomerSummaryCardProps = CustomerSummaryCardContent & {
  label: string;
  /** `@tide-design/icons` 아이콘 */
  icon: ReactNode;
  /** 아이콘 바탕 색. `data-color` + accent 토큰이라 테마를 따라간다. */
  color: Color;
};

/** 고객 요약 지표 한 칸: 아이콘, 이름, 값, 보조 설명 */
export function CustomerSummaryCard({
  label,
  value,
  hint,
  icon,
  color,
  loading,
}: CustomerSummaryCardProps) {
  return (
    <Card className="flex items-start gap-4 p-5 shadow-sm">
      <span
        data-color={color}
        aria-hidden
        className="flex size-10 shrink-0 items-center justify-center rounded-lg bg-accent-subtle text-accent-on-subtle"
      >
        {icon}
      </span>
      <div className="flex min-w-0 flex-1 flex-col gap-1">
        <span className="text-label-md text-muted">{label}</span>
        {loading ? (
          <LoadingArea label={`${label} 불러오는 중`} className="flex flex-col gap-1">
            <SkeletonText className="w-20 text-heading-md" />
            <SkeletonText className="w-28 text-body-sm" />
          </LoadingArea>
        ) : (
          <>
            <p className="text-heading-md tabular-nums">{value}</p>
            <p className="text-body-sm text-muted">{hint}</p>
          </>
        )}
      </div>
    </Card>
  );
}
