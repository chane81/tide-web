import { connection } from "next/server";

import { simulateLatency } from "@/libs/simulateLatency";

import { type CustomerSummary, summarizeCustomers } from "../../libs/summarizeCustomers";
import { customersMock } from "./customers.mock";
import type { GetCustomersResponse } from "./customers.types";

// 정적 셸 뒤에 Skeleton이 보일 만큼(300ms 넘게) 늦게 답한다. 요약이 목록보다 먼저 온다(ADR 0004).
const CUSTOMER_SUMMARY_LATENCY_MS = 500;
const CUSTOMERS_LATENCY_MS = 1500;

/** 모든 고객(가입 최신순, 목업). 요청마다 읽으므로 부르는 쪽을 `<Suspense>`로 감싼다. 검색·필터·정렬·페이지는 client에서 한다. */
export async function getCustomers(): Promise<GetCustomersResponse> {
  await connection();
  await simulateLatency(CUSTOMERS_LATENCY_MS);

  return { items: customersMock };
}

/** 고객 요약 지표(목업). 서버가 집계해 목록보다 가볍다. 부르는 쪽을 `<Suspense>`로 감싼다. */
export async function getCustomerSummary(): Promise<CustomerSummary> {
  await connection();
  await simulateLatency(CUSTOMER_SUMMARY_LATENCY_MS);

  return summarizeCustomers(customersMock);
}
