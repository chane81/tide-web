import { Card, Skeleton } from "@tide-design/components";

import { LoadingArea } from "@/components/LoadingArea";
import { SkeletonText } from "@/components/SkeletonText";

// 목업 목록 길이와 맞춰 내용이 와도 카드 높이가 튀지 않게 한다.
const ROW_COUNT = 5;

/** 상위 회원 카드 자리. 카드 틀은 바로 보이고 줄 모양만 300ms 뒤에 드러난다. */
export function MemberListSkeleton() {
  return (
    <Card className="flex-1 px-5 py-1 shadow-sm">
      <LoadingArea label="상위 회원 불러오는 중" className="divide-y divide-default">
        {Array.from({ length: ROW_COUNT }, (_, i) => (
          <div key={i} className="flex items-center gap-3 py-3">
            <Skeleton variant="circle" size="sm" />
            <div className="flex flex-1 flex-col">
              <SkeletonText className="w-24 text-label-md" />
              <SkeletonText className="w-40 text-caption" />
            </div>
            <Skeleton variant="rect" className="h-5 w-14 rounded-full" />
          </div>
        ))}
      </LoadingArea>
    </Card>
  );
}
