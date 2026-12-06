import { Card, Skeleton } from "@tide-design/components";

import { LoadingArea } from "@/components/LoadingArea";

import { CUSTOMERS_PAGE_SIZE } from "../constants/customers";

/** 고객 요약 네 칸 + 고객 표 자리. 표 줄 수는 한 페이지 크기와 같다. */
export function CustomersSkeleton() {
  return (
    <LoadingArea label="고객 목록 불러오는 중" className="flex flex-col gap-6">
      <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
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
      </div>
      <Card className="flex flex-col gap-4 p-6 shadow-sm">
        <div className="flex items-baseline justify-between gap-2">
          <Skeleton className="w-24 text-heading-sm" />
          <Skeleton className="w-14 text-body-sm" />
        </div>
        <div className="flex flex-col gap-3 sm:flex-row">
          <Skeleton variant="rect" className="h-9 flex-1" />
          <Skeleton variant="rect" className="h-9 sm:w-40" />
        </div>
        <div className="divide-y divide-default">
          {Array.from({ length: CUSTOMERS_PAGE_SIZE + 1 }, (_, i) => (
            <div key={i} className="flex items-center gap-4 py-3">
              <Skeleton variant="rect" className="size-4 shrink-0" />
              <Skeleton variant="circle" size="sm" className="hidden sm:block" />
              <Skeleton className="w-28 text-label-md" />
              <Skeleton className="hidden w-44 text-body-sm xl:block" />
              <Skeleton variant="rect" className="hidden h-5 w-12 rounded-full sm:block" />
              <Skeleton className="ms-auto w-16 text-label-md" />
            </div>
          ))}
        </div>
      </Card>
    </LoadingArea>
  );
}
