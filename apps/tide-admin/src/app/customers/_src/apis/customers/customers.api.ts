import { connection } from "next/server";

import { simulateLatency } from "@/libs/simulateLatency";

import { customersMock } from "./customers.mock";
import type { GetCustomersResponse } from "./customers.types";

// 정적 셸 뒤에 Skeleton이 보일 만큼(300ms 넘게) 늦게 답한다(ADR 0004).
const CUSTOMERS_LATENCY_MS = 1000;

/** 모든 고객(가입 최신순, 목업). 요청마다 읽으므로 부르는 쪽을 `<Suspense>`로 감싼다. 검색·필터·정렬·페이지는 client에서 한다. */
export async function getCustomers(): Promise<GetCustomersResponse> {
  await connection();
  await simulateLatency(CUSTOMERS_LATENCY_MS);

  return { items: customersMock };
}
