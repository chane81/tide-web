import { cacheLife } from "next/cache";
import { connection } from "next/server";

import { simulateLatency } from "@/libs/simulateLatency";

import {
  monthlyOrdersMock,
  purchasesAsOf,
  recentPurchasesMock,
  salesKpisMock,
  salesReportMock,
} from "./sales.mock";
import type {
  GetMonthlyOrdersResponse,
  GetRecentPurchasesResponse,
  GetSalesKpisResponse,
  GetSalesReportResponse,
} from "./sales.types";

// 정적 셸 뒤에 Skeleton이 보일 만큼(300ms 넘게) 늦게 답한다(ADR 0004).
const RECENT_PURCHASES_LATENCY_MS = 1200;

/** 오늘 매출·주문 수(어제 대비). 목업이다. */
export async function getSalesKpis(): Promise<GetSalesKpisResponse> {
  "use cache";
  cacheLife("hours");

  return salesKpisMock;
}

/** 기간별 매출 보고서(이번·지난 기간). 탭 전환은 client에서 한다. */
export async function getSalesReport(): Promise<GetSalesReportResponse> {
  "use cache";
  cacheLife("hours");

  return salesReportMock;
}

/** 최근 12개월 월별 주문 수 */
export async function getMonthlyOrders(): Promise<GetMonthlyOrdersResponse> {
  "use cache";
  cacheLife("hours");

  return monthlyOrdersMock;
}

/** 최근 구매 활동. 요청마다 새로 읽으므로 부르는 쪽을 `<Suspense>`로 감싼다. */
export async function getRecentPurchases(): Promise<GetRecentPurchasesResponse> {
  await connection();
  await simulateLatency(RECENT_PURCHASES_LATENCY_MS);

  return { items: recentPurchasesMock, asOf: purchasesAsOf };
}
