import { Card, Skeleton } from "@tide-design/components";

import { LoadingArea } from "@/components/LoadingArea";

/** 고객 요약 네 칸 자리 */
export function CustomerSummarySkeleton() {
  return (
    <LoadingArea label="고객 요약 불러오는 중" className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
      {Array.from({ length: 4 }, (_, i) => (
        <Card key={i} className="flex items-start gap-4 p-5 shadow-sm">
          <Skeleton variant="rect" className="size-10 shrink-0 rounded-lg" />
          <div className="flex flex-1 flex-col gap-2">
            <Skeleton className="w-16 text-label-md" />
            <Skeleton className="w-24 text-heading-md" />
            <Skeleton className="w-28 text-body-sm" />
          </div>
        </Card>
      ))}
    </LoadingArea>
  );
}
