"use client";

import {
  Card,
  Checkbox,
  Skeleton,
  Table,
  TableBody,
  TableHead,
  TableHeaderCell,
  TableRow,
} from "@tide-design/components";
import { useState } from "react";

import { PageNavigation } from "@/components/PageNavigation";
import { toasts } from "@/libs/toasts";

import type { Customer } from "../../apis/customers/customers.types";
import { CUSTOMERS_PAGE_SIZE } from "../../constants/customers";
import type { CustomerSortKey } from "../../libs/sortCustomers";
import { BulkActions } from "./components/BulkActions";
import { CustomerDetailDialog } from "./components/CustomerDetailDialog";
import { CustomerEmptyState } from "./components/CustomerEmptyState";
import { CustomerRow } from "./components/CustomerRow";
import { CustomerRowSkeleton } from "./components/CustomerRowSkeleton";
import { CustomerToolbar } from "./components/CustomerToolbar";
import { SortableHeaderCell } from "./components/SortableHeaderCell";
import { useCustomerTable } from "./hooks/useCustomerTable";

/** 선택 열 + 이름·이메일·상태·가입일·결제 금액 */
const COLUMN_COUNT = 6;

export type CustomerTableProps =
  | { customers: Customer[]; loading?: false }
  | {
      customers?: never;
      /** 검색·필터·머리줄은 그대로 두고 수·행만 Skeleton으로 그린다(입력은 막는다). */
      loading: true;
    };

const NO_CUSTOMERS: Customer[] = [];

/** 검색·필터·정렬·페이지·다중 선택이 되는 고객 표와 일괄 동작, 고객 상세 */
export function CustomerTable({ customers = NO_CUSTOMERS, loading }: CustomerTableProps) {
  const table = useCustomerTable(customers);
  const [detail, setDetail] = useState<Customer | null>(null);
  const someSelected = table.selectedCount > 0 && !table.allSelected;

  function sortProps(key: CustomerSortKey) {
    return {
      direction: table.sort.key === key ? table.sort.direction : null,
      onSort: () => table.toggleSort(key),
    };
  }

  function handleExport() {
    toasts.add({
      title: `고객 ${table.selectedCount}명을 내보냈습니다`,
      description: "customers.csv",
      color: "success",
    });
  }

  function handleDelete() {
    const count = table.deleteSelected();
    toasts.add({ title: `고객 ${count}명을 삭제했습니다`, color: "success" });
  }

  return (
    <Card
      render={<section aria-labelledby="customers-title" aria-busy={loading || undefined} />}
      className="flex flex-col gap-4 p-6 shadow-sm"
    >
      <div className="flex items-baseline justify-between gap-2">
        <h2 className="text-heading-sm" id="customers-title">
          고객 목록
        </h2>
        <p className="text-body-sm text-muted">
          {loading
            ? null
            : table.resultCount === table.totalCount
              ? `총 ${table.totalCount}명`
              : `${table.totalCount}명 중 ${table.resultCount}명`}
        </p>
      </div>
      <CustomerToolbar
        query={table.query}
        status={table.status}
        onQueryChange={table.setQuery}
        onStatusChange={table.setStatus}
        disabled={loading}
      />
      <BulkActions
        selectedCount={table.selectedCount}
        onExport={handleExport}
        onDelete={handleDelete}
      />
      <div className="overflow-x-auto">
        {/* 열 폭을 내용이 아니라 머리 칸에서 정한다. 내용을 따르면 Skeleton → 고객, 페이지·정렬이 바뀔 때마다 열이 움직인다.
            폭을 안 준 이름·이메일 열이 남는 폭을 나눠 갖는다. */}
        <Table aria-labelledby="customers-title" className="table-fixed">
          <TableHead>
            <TableRow>
              <TableHeaderCell className="w-12">
                <Checkbox
                  aria-label="검색 결과 전체 선택"
                  size="sm"
                  checked={table.allSelected}
                  indeterminate={someSelected}
                  disabled={table.resultCount === 0}
                  onChange={table.toggleAll}
                />
              </TableHeaderCell>
              <SortableHeaderCell {...sortProps("name")} disabled={loading}>
                이름
              </SortableHeaderCell>
              <TableHeaderCell className="hidden xl:table-cell">이메일</TableHeaderCell>
              <TableHeaderCell className="hidden w-20 sm:table-cell">상태</TableHeaderCell>
              <SortableHeaderCell
                {...sortProps("joinedAt")}
                className="hidden w-36 md:table-cell"
                disabled={loading}
              >
                가입일
              </SortableHeaderCell>
              <SortableHeaderCell
                {...sortProps("totalSpent")}
                align="end"
                className="w-28"
                disabled={loading}
              >
                결제 금액
              </SortableHeaderCell>
            </TableRow>
          </TableHead>
          <TableBody>
            {loading ? (
              Array.from({ length: CUSTOMERS_PAGE_SIZE }, (_, i) => <CustomerRowSkeleton key={i} />)
            ) : table.page.items.length === 0 ? (
              <CustomerEmptyState colSpan={COLUMN_COUNT} onReset={table.resetFilter} />
            ) : (
              table.page.items.map((customer) => (
                <CustomerRow
                  key={customer.id}
                  customer={customer}
                  selected={table.isSelected(customer.id)}
                  onToggle={() => table.toggleRow(customer.id)}
                  onOpen={() => setDetail(customer)}
                />
              ))
            )}
          </TableBody>
        </Table>
      </div>
      {/* 내용이 와서 페이지 번호가 생겨도 표 높이가 바뀌지 않게 자리를 잡는다. */}
      {loading && <Skeleton variant="rect" className="mx-auto h-8 w-72 max-w-full" />}
      {table.page.pageCount > 1 && (
        <PageNavigation
          aria-label="고객 목록 페이지"
          page={table.page.page}
          pageCount={table.page.pageCount}
          onPageChange={table.setPage}
        />
      )}
      {loading && <span className="sr-only">고객 목록 불러오는 중</span>}
      <CustomerDetailDialog customer={detail} onClose={() => setDetail(null)} />
    </Card>
  );
}
