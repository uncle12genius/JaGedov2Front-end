'use client';

import { useCallback, useState, useMemo, useEffect } from 'react';
import { useColumn } from '@/hooks/use-column';
import { useTable } from '@/hooks/use-table';
import ControlledTable from '@/components/controlled-table';
import { PiMagnifyingGlassBold } from 'react-icons/pi';
import { Input } from 'rizzui';
import { getColumns } from './columns';
import FilterElement from './filter-element';
import WidgetCard2 from '@/components/cards/widget-card2';
import { useSession } from 'next-auth/react';
import QuotationProFilters from '@/app/shared/explore-listing/professional-quot-filters';
import { useSearchParams } from 'next/navigation';
import hasSearchedParams from '@/utils/has-searched-params';

const filterState = {
  date: [null, null],
  status: '',
};

export default function ProfessionalQuotationsTable({
  className,
  quotationData,
}: {
  className?: string;
  quotationData: any;
}) {
  const [pageSize, setPageSize] = useState(7);
  const { data: session } = useSession();
  const assetId = session?.user.metadata.assetId;
  let filteredQuotations = quotationData.filter(
    (quotation: { metadata: { category: string } }) => {
      return quotation.metadata?.category === 'professional';
    }
  );
  //   filteredQuotations = quotationData.filter(
  //   (quotation: { metadata: { professionals: any[] } }) => {
  //     return quotation.metadata?.professionals?.includes(
  //       session?.user?.metadata?.assetId
  //     );
  //   }
  // );
  
  filteredQuotations = quotationData.filter(
    (quotation: { metadata: { professionals: any[] } }) => {
      return (
        quotation.metadata?.professionals &&
        Array.isArray(quotation.metadata.professionals)
      );
    }
  );

  filteredQuotations = filteredQuotations.filter(
    (quotation: { metadata: { professionals: any[] }, assetId: string }) => {
      return quotation.metadata?.professionals?.includes(
        session?.user?.metadata?.assetId
      ) || quotation.assetId === session?.user?.metadata?.assetId;
    }
  );

  const onHeaderCellClick = (value: string) => ({
    onClick: () => {
      handleSort(value);
    },
  });

  // const quotationData = await fetchQuotations({});

  const transformedRequests = filteredQuotations.map(
    (
      requestDetails: {
        id: any;
        createdDate: any;
        metadata: {
          category: string;
          packageType: string;
          county: string;
          subCounty: string;
          profession: string;
          managed: string;
          assignedTo: string;
        };
        status: any;
      },
      index: number
    ) => ({
      number: index + 1, // Generate sequential number
      id: requestDetails.id,
      date: requestDetails.createdDate, // Extract date from createdDate
      category: requestDetails.metadata.category || '', // Use a default value
      subCategory: requestDetails.metadata.profession || '', // Map 'packageType' to 'subCategory'
      requestType: `${requestDetails.metadata.packageType}` || '', // Construct 'requestType'
      county: requestDetails.metadata.county || '', // Map 'county'
      subCounty: requestDetails.metadata.subCounty || '', // Map 'subCounty'
      // status: requestDetails.status || '',

      status: !requestDetails.metadata.assignedTo
        ? 'under review'
        : assetId === requestDetails.metadata.assignedTo
          ? 'won bid'
          : 'lost bid',

      requestTypeId: requestDetails.id, // No direct mapping, using id as requestTypeId
    })
  );

  const onDeleteItem = useCallback((id: string) => {
    handleDelete(id);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);
  const searchParams = useSearchParams();
  const subCategory = searchParams.get('subCategory');
  const status = searchParams.get('status');

  const transformedRequests1 = hasSearchedParams()
    ? transformedRequests.filter((item: any) => {
      const matchesCounty = subCategory
        ? item.subCategory.toLowerCase() === subCategory.toLowerCase()
        : true;
      const matchesStatus = status
        ? item.status.toLowerCase() === status.toLowerCase()
        : true;
      return matchesCounty && matchesStatus;
    })
    : transformedRequests;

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
  } = useTable(transformedRequests1, pageSize, filterState);

  const columns = useMemo(
    () =>
      getColumns({
        data: transformedRequests1,
        sortConfig,
        checkedItems: selectedRowKeys,
        onHeaderCellClick,
        onDeleteItem,
        onChecked: handleRowSelect,
        handleSelectAll,
      }),
    // eslint-disable-next-line react-hooks/exhaustive-deps
    [
      selectedRowKeys,
      onHeaderCellClick,
      sortConfig.key,
      sortConfig.direction,
      onDeleteItem,
      handleRowSelect,
      handleSelectAll,
    ]
  );

  const { visibleColumns } = useColumn(columns);

  useEffect(() => {
    handleReset();
  }, [quotationData]);

  return (
    <>
      <QuotationProFilters className="mb-2 justify-end" />
      <WidgetCard2
        className={className}
        headerClassName="mb-2 items-start flex-col @[57rem]:flex-row @[57rem]:items-center"
        actionClassName="grow @[57rem]:ps-11 ps-0 items-center w-full @[42rem]:w-full @[57rem]:w-auto "
        title="Quotations"
        titleClassName="whitespace-nowrap font-inter"
        action={
          <div className=" mt-4 flex w-full flex-col-reverse items-center justify-between  gap-3  @[42rem]:flex-row @[57rem]:mt-0">
            <div className="flex w-full items-center gap-3 @[42rem]:w-auto @[70rem]:w-80">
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
          </div>
        }
      >
        <ControlledTable
          variant="minimal"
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
    </>
  );
}
