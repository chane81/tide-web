import { Card, Skeleton } from "@tide-design/components";

import { LoadingArea } from "@/components/LoadingArea";

import { CUSTOMERS_PAGE_SIZE } from "../constants/customers";

/** 고객 표 자리. 카드 틀은 바로 보이고 줄 모양만 300ms 뒤에 드러난다. 줄 수는 머리줄 + 한 페이지 크기다. */
export function CustomerTableSkeleton() {
  return (
    <Card className="p-6 shadow-sm">
      <LoadingArea label="고객 목록 불러오는 중" className="flex flex-col gap-4">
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
      </LoadingArea>
    </Card>
  );
}
