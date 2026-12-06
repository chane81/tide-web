import type { Metadata } from "next";
import { Suspense } from "react";

import { PageHeader } from "@/components/PageHeader";

import { CustomerList } from "./_src/components/CustomerList";
import { CustomerSummary } from "./_src/components/CustomerSummary";
import { CustomerSummarySkeleton } from "./_src/components/CustomerSummarySkeleton";
import { CustomerTableSkeleton } from "./_src/components/CustomerTableSkeleton";

export const metadata: Metadata = { title: "고객 목록" };

export default function Page() {
  return (
    <>
      <PageHeader
        title="고객 목록"
        description="고객을 검색하고 상태별로 관리합니다."
        breadcrumbs={[{ label: "고객" }, { label: "고객 목록" }]}
      />
      <div className="flex flex-col gap-6">
        <Suspense fallback={<CustomerSummarySkeleton />}>
          <CustomerSummary />
        </Suspense>
        <Suspense fallback={<CustomerTableSkeleton />}>
          <CustomerList />
        </Suspense>
      </div>
    </>
  );
}
