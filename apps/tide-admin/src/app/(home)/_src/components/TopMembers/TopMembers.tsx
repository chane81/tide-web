import { Suspense } from "react";

import { MemberList } from "./components/MemberList";
import { MemberListSkeleton } from "./components/MemberListSkeleton";

/** 상위 회원 목록. 제목은 정적 셸에 들어가고 목록 카드만 요청 때 스트리밍된다. */
export function TopMembers() {
  return (
    // 옆 「시작하기」와 같이 제목을 카드 밖에 두어 두 열의 머리 줄을 맞춘다.
    <section aria-labelledby="top-members-title" className="flex flex-col gap-3">
      <h2 className="text-heading-sm" id="top-members-title">
        상위 회원
      </h2>
      <Suspense fallback={<MemberListSkeleton />}>
        <MemberList />
      </Suspense>
    </section>
  );
}
