import { Skeleton } from "@tide-design/components";

import { LoadingArea } from "@/components/LoadingArea";
import { SkeletonText } from "@/components/SkeletonText";

// 목업 목록 길이와 맞춰 내용이 와도 카드 높이가 튀지 않게 한다.
const ROW_COUNT = 5;

/** 최근 구매 목록 자리: `PurchaseItem`과 같은 줄 모양 */
export function PurchaseListSkeleton() {
  return (
    <LoadingArea label="최근 구매 불러오는 중" className="divide-y divide-default">
      {Array.from({ length: ROW_COUNT }, (_, i) => (
        <div key={i} className="flex items-start gap-3 py-3">
          <Skeleton variant="circle" size="sm" />
          <div className="flex flex-1 flex-col gap-0.5">
            <SkeletonText className="w-3/4 text-body-sm" />
            <SkeletonText className="w-16 text-caption" />
          </div>
          <SkeletonText className="w-14 text-label-md" />
        </div>
      ))}
    </LoadingArea>
  );
}
