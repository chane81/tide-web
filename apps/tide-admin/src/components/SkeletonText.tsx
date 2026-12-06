import { Skeleton } from "@tide-design/components";
import type { ReactElement } from "react";

export interface SkeletonTextProps {
  /** 타이포 class(`text-body-sm` 등)와 폭·배치 class */
  className?: string;
}

/** 글 한 줄 자리. tide `Skeleton`은 높이가 1em이라, 줄 높이까지 차지하도록 줄 상자로 감싼다. */
export function SkeletonText({ className }: SkeletonTextProps): ReactElement {
  return (
    <div aria-hidden="true" className={className}>
      <Skeleton className="inline-block w-full align-middle" />
    </div>
  );
}
