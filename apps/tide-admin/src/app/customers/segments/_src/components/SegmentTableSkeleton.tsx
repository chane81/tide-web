import { Card, Skeleton } from "@tide-design/components";

import { LoadingArea } from "@/components/LoadingArea";

import { SEGMENTS } from "../constants/segments";

/** 세그먼트 표 자리. 카드 틀과 제목은 바로 보이고 줄 모양만 300ms 뒤에 드러난다. */
export function SegmentTableSkeleton() {
  return (
    <Card className="flex flex-col gap-4 p-5">
      <h2 className="text-heading-xs">세그먼트별 현황</h2>
      <LoadingArea label="세그먼트 불러오는 중" className="divide-y divide-default">
        {SEGMENTS.map((segment) => (
          <div key={segment.id} className="flex items-center gap-6 py-3">
            <div className="flex w-40 flex-col gap-1.5">
              <Skeleton variant="rect" className="h-5 w-12 rounded-full" />
              <Skeleton className="w-36 text-body-sm" />
            </div>
            <Skeleton className="w-12 text-body-md" />
            <Skeleton variant="rect" className="hidden h-2 flex-1 rounded-full md:block" />
            <Skeleton className="hidden w-20 text-body-md sm:block" />
            <Skeleton className="hidden w-20 text-body-md lg:block" />
          </div>
        ))}
      </LoadingArea>
    </Card>
  );
}
