import { Button } from "@tide-design/components";
import { SearchXIcon } from "@tide-design/icons";

export interface CustomerEmptyStateProps {
  onReset: () => void;
}

/**
 * 검색·필터 결과가 없을 때 표 머리줄 아래(표 밖)에 보이는 안내. tide에 EmptyState가 없어 조립했다.
 * 표 안 `colSpan` 칸으로 두면 좁은 화면에서 숨긴 열 수만큼 머리 칸 없는 열이 생겨, 고정 레이아웃(table-fixed)이 남는 폭을 그 열에도 나눠 머리 칸이 한쪽에 몰린다.
 */
export function CustomerEmptyState({ onReset }: CustomerEmptyStateProps) {
  return (
    <div className="flex flex-col items-center gap-3 py-10 text-center">
      <SearchXIcon className="size-6 text-muted" />
      <div className="flex flex-col gap-1">
        <span className="text-label-md">조건에 맞는 고객이 없습니다</span>
        <p className="text-body-sm text-muted">검색어를 바꾸거나 상태 필터를 풀어 보세요.</p>
      </div>
      <Button variant="outline" color="neutral" size="sm" onClick={onReset}>
        검색 초기화
      </Button>
    </div>
  );
}
