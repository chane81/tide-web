import type { Color } from "@tide-design/components";
import { MoonIcon, UserCheckIcon, UsersIcon, WalletIcon } from "@tide-design/icons";
import type { ReactNode } from "react";

export type CustomerSummaryKey = "total" | "active" | "dormant" | "spent";

export interface CustomerSummaryItem {
  key: CustomerSummaryKey;
  label: string;
  icon: ReactNode;
  color: Color;
}

/** 고객 요약 네 칸. 데이터가 아니라서 로딩 중에도 이름·아이콘은 바로 보인다. */
export const CUSTOMER_SUMMARY_ITEMS: readonly CustomerSummaryItem[] = [
  { key: "total", label: "전체 고객", icon: <UsersIcon size={20} />, color: "primary" },
  { key: "active", label: "활성", icon: <UserCheckIcon size={20} />, color: "success" },
  { key: "dormant", label: "휴면", icon: <MoonIcon size={20} />, color: "warning" },
  { key: "spent", label: "총 결제 금액", icon: <WalletIcon size={20} />, color: "info" },
];
