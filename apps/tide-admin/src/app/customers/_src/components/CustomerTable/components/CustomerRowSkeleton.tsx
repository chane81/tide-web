import { Skeleton, TableCell, TableRow } from "@tide-design/components";

import { SkeletonText } from "@/components/SkeletonText";

/** 고객 한 줄 자리. `CustomerRow`와 같은 칸·숨김 규칙을 따른다. */
export function CustomerRowSkeleton() {
  return (
    <TableRow aria-hidden="true">
      <TableCell>
        <Skeleton variant="rect" className="size-4" />
      </TableCell>
      <TableCell>
        <div className="flex items-center gap-3">
          <Skeleton variant="circle" size="sm" className="hidden sm:block" />
          <div className="flex min-w-0 flex-1 flex-col">
            <SkeletonText className="w-16 text-label-md" />
            <SkeletonText className="w-32 max-w-full text-caption xl:hidden" />
          </div>
        </div>
      </TableCell>
      <TableCell className="hidden xl:table-cell">
        <SkeletonText className="w-44 max-w-full" />
      </TableCell>
      <TableCell className="hidden sm:table-cell">
        <Skeleton variant="rect" className="h-5 w-10 rounded-sm" />
      </TableCell>
      <TableCell className="hidden md:table-cell">
        <SkeletonText className="w-28" />
      </TableCell>
      <TableCell>
        <SkeletonText className="ms-auto w-14" />
      </TableCell>
    </TableRow>
  );
}
