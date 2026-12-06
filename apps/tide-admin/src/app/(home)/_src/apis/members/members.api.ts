import { connection } from "next/server";

import { simulateLatency } from "@/libs/simulateLatency";

import { topMembersMock } from "./members.mock";
import type { GetTopMembersResponse } from "./members.types";

// 정적 셸 뒤에 Skeleton이 보일 만큼(300ms 넘게) 늦게 답한다(ADR 0004).
const TOP_MEMBERS_LATENCY_MS = 800;

/** 상위 회원 목록(목업). 온라인 상태가 바뀌므로 요청마다 읽는다. 부르는 쪽을 `<Suspense>`로 감싼다. */
export async function getTopMembers(): Promise<GetTopMembersResponse> {
  await connection();
  await simulateLatency(TOP_MEMBERS_LATENCY_MS);

  return { items: topMembersMock };
}
