import type { Metadata } from "next";
import { Suspense } from "react";

import { PageHeader } from "@/components/PageHeader";

import { CustomersContent } from "./_src/components/CustomersContent";
import { CustomersSkeleton } from "./_src/components/CustomersSkeleton";

export const metadata: Metadata = { title: "고객 목록" };

export default function Page() {
  return (
    <>
      <PageHeader
        title="고객 목록"
        description="고객을 검색하고 상태별로 관리합니다."
        breadcrumbs={[{ label: "고객" }, { label: "고객 목록" }]}
      />
      <Suspense fallback={<CustomersSkeleton />}>
        <CustomersContent />
      </Suspense>
    </>
  );
}
