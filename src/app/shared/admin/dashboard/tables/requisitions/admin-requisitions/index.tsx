'use client';

import { useCallback, useState, useMemo, useEffect } from 'react';
import { useColumn } from '@/hooks/use-column';
import { useTable } from '@/hooks/use-table';
import ControlledTable from '@/components/controlled-table';
import { PiMagnifyingGlassBold } from 'react-icons/pi';
import { Input } from 'rizzui';
import { requisitions } from '@/data/job-data';
import { getColumns } from './columns';
import FilterElement from './filter-element';
import WidgetCard2 from '@/components/cards/widget-card2';
import { useSearchParams } from 'next/navigation';

const filterState = {
  date: [null, null],
  status: '',
};
export default function RequisitionsTable({
  className,
  requests,
  totalTransactions,
  thePageSize,
}: {
  thePageSize: any;
  totalTransactions: number;
  className?: string;
  requests: any;
}) {
  const [pageSize, setPageSize] = useState(7);

  const onHeaderCellClick = (value: string) => ({
    onClick: () => {
      handleSort(value);
    },
  });

  const onDeleteItem = useCallback((id: string) => {
    handleDelete(id);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const searchParams = useSearchParams();
  const [filteredTransactions, setFilteredTransactions] = useState(requests);

  useEffect(() => {
    const category = searchParams.get('category');
    const status = searchParams.get('status');

    const filtered = requests.filter((item: any) => {
      const matchesCounty = category
        ? item.category.toLowerCase() === category.toLowerCase()
        : true;
      const matchesStatus = status
        ? item.status.toLowerCase() === status.toLowerCase()
        : true;
      return matchesCounty && matchesStatus;
    });
    setFilteredTransactions(filtered);
  }, [searchParams]);

  const {
    isLoading,
    isFiltered,
    tableData,
    currentPage,
    totalItems,
    handlePaginate,
    filters,
    updateFilter,
    searchTerm,
    handleSearch,
    sortConfig,
    handleSort,
    selectedRowKeys,
    handleRowSelect,
    handleSelectAll,
    handleDelete,
    handleReset,
  } = useTable(filteredTransactions, pageSize, filterState);

  const columns = getColumns({
    data: filteredTransactions,
    sortConfig,
    checkedItems: selectedRowKeys,
    onHeaderCellClick,
    onDeleteItem,
    onChecked: handleRowSelect,
    handleSelectAll,
  });

  const { visibleColumns } = useColumn(columns);
  useEffect(() => {
    handleReset();
  }, [requests, filteredTransactions]);

  return (
    <WidgetCard2
      className={className}
      headerClassName="mb-2 items-start flex-col @[57rem]:flex-row @[57rem]:items-center"
      actionClassName="grow @[57rem]:ps-11 ps-0 items-center w-full @[42rem]:w-full @[57rem]:w-auto "
      title="REQUESTS"
      titleClassName="whitespace-nowrap font-inter"
      action={
        <div className="mt-4 flex w-full flex-col-reverse items-center justify-between  gap-3  @[42rem]:flex-row @[57rem]:mt-0">
          <span></span>
          <Input
            className="w-full @[42rem]:w-auto @[70rem]:w-80"
            type="search"
            placeholder="Search for user details..."
            inputClassName="h-9"
            value={searchTerm}
            onClear={() => handleSearch('')}
            onChange={(event) => handleSearch(event.target.value)}
            clearable
            prefix={<PiMagnifyingGlassBold className="h-4 w-4" />}
          />
        </div>
      }
    >
      <ControlledTable
        variant="modern"
        data={tableData}
        isLoading={isLoading}
        showLoadingText={true}
        // @ts-ignore
        columns={visibleColumns}
        paginatorOptions={{
          pageSize,
          setPageSize,
          total: totalItems,
          current: currentPage,
          onChange: (page: number) => handlePaginate(page),
        }}
        className="-mx-5 lg:-mx-5"
      />
    </WidgetCard2>
  );
}
