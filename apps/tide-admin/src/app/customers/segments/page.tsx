import type { Metadata } from "next";
import { Suspense } from "react";

import { PageHeader } from "@/components/PageHeader";

import { SegmentsContent } from "./_src/components/SegmentsContent";
import { SegmentTable } from "./_src/components/SegmentTable";

export const metadata: Metadata = { title: "세그먼트" };

export default function Page() {
  return (
    <>
      <PageHeader
        title="세그먼트"
        description="고객을 활동과 결제 규모로 나눠 봅니다."
        breadcrumbs={[{ label: "고객" }, { label: "세그먼트" }]}
      />
      <Suspense fallback={<SegmentTable loading />}>
        <SegmentsContent />
      </Suspense>
    </>
  );
}
