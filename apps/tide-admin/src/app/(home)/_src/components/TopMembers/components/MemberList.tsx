import { Card } from "@tide-design/components";

import { getTopMembers } from "../../../apis/members/members.api";
import { MemberRow } from "./MemberRow";

/** 상위 회원 카드. 요청마다 읽으므로 `<Suspense>` 안에 둔다. */
export async function MemberList() {
  const { items } = await getTopMembers();

  return (
    // flex-1: 왼쪽 열(시작하기 + 이번 달 목표)과 카드 아래 끝을 맞춘다.
    <Card render={<ul />} className="flex-1 divide-y divide-default px-5 py-1 shadow-sm">
      {items.map((member) => (
        <MemberRow key={member.id} member={member} />
      ))}
    </Card>
  );
}
