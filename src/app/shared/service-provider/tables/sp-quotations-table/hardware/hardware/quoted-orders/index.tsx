'use client';

import { useCallback, useState, useMemo } from 'react';
import { useColumn } from '@/hooks/use-column';
import { useTable } from '@/hooks/use-table';
import ControlledTable from '@/components/controlled-table';
import { PiMagnifyingGlassBold } from 'react-icons/pi';
import { Input } from 'rizzui';
import { getColumns } from './columns';
import FilterElement from './filter-element';
import WidgetCard2 from '@/components/cards/widget-card2';
import { useSession } from 'next-auth/react';
import { usePathname } from 'next/navigation';

const filterState = {
  date: [null, null],
  status: '',
};
export default function QuotedHardwareOrders({
  className,
  orders,
}: {
  className?: string;
  orders: any;
}) {
  const [pageSize, setPageSize] = useState(10);

  const { data: session } = useSession();

  const assetId = session?.user.metadata.assetId;
  const path = usePathname();

  let filteredOrders = orders.filter(
    (quotation: {
      metadata: {
        selectedServiceProvider: number; serviceProviders: {
          serviceProvider: {
            status: string; serviceProviderIds: string, serviceProviderAssetIds: string
          }
        }[]
      }
    }) => {
      return quotation.metadata?.serviceProviders.some(
        (provider) => ((provider.serviceProvider.serviceProviderIds === assetId || provider.serviceProvider.serviceProviderAssetIds === assetId) && provider.serviceProvider.status === "quoted")
      ) && quotation.metadata?.selectedServiceProvider === undefined || null;
    }
  );
  console.log(filteredOrders, 'filteredOrders01');
  filteredOrders.filter(
    (quotation: {
      metadata: {
        selectedServiceProvider: undefined; serviceProviders: {
          serviceProvider: {
            serviceProviderIds: string | undefined;
            serviceProviderAssetIds: string | undefined; status: string, shippingFee: string
          }
        }[]
      }
    }) => {
      return quotation.metadata?.serviceProviders.some(
        (provider) => (provider.serviceProvider.status === "quoted" && typeof provider.serviceProvider?.shippingFee === 'number' && !isNaN(provider.serviceProvider?.shippingFee))
          && provider.serviceProvider.serviceProviderIds === assetId || provider.serviceProvider.serviceProviderAssetIds === assetId
      )
    }
  );

  const onHeaderCellClick = (value: string) => ({
    onClick: () => {
      handleSort(value);
    },
  });

  const onDeleteItem = useCallback((id: string) => {
    handleDelete(id);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const transformedRequests = filteredOrders.map(
    (
      order: {
        orderId: any;
        orderNumber: any;
        createdAt: any;
        billingAddress: any;
        shippingAddress: any;
        cartId: any;
        currency: any;
        customer: any;
        customerEmail: any;
        grandTotal: any;
        integrationOrderId: any;
        items: any;
        paymentMethod: any;
        paymentMethodName: any;
        shippingMethodName: any;
        sid: any;
        updatedAt: any;
        uuid: any;
        status: any;
        shipmentStatus: any;
        paymentStatus: any;
      },
      index: number
    ) => ({
      number: index + 1,
      id: order.orderId,
      orderNumber: order.orderNumber,
      date: order.createdAt,
      billingAddress: order.billingAddress,
      shippingAddress: order.shippingAddress,
      cartId: order.cartId,
      currency: order.currency,
      customer: order.customer,
      customerEmail: order.customer.email,
      grandTotal: order.grandTotal,
      integrationOrderId: order.integrationOrderId,
      items: order.items,
      paymentMethod: order.paymentMethod,
      paymentMethodName: order.paymentMethodName,
      shippingMethodName: order.shippingMethodName,
      sid: order.sid,
      updatedAt: order.updatedAt,
      uuid: order.uuid,
      status: order.status,
      shipmentStatus: order.status.shipmentStatus,
      paymentStatus: order.status.paymentStatus,
    })
  );

  console.log(transformedRequests[0], 'transformedRequests');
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
  } = useTable(transformedRequests, pageSize, filterState);

  const columns = useMemo(
    () =>
      getColumns({
        data: transformedRequests,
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

  return (
    <WidgetCard2
      className={className}
      headerClassName="mb-2 items-start flex-col @[57rem]:flex-row @[57rem]:items-center"
      actionClassName="grow @[57rem]:ps-11 ps-0 items-center w-full @[42rem]:w-full @[57rem]:w-auto "
      title="Quoted Orders"
      titleClassName="whitespace-nowrap font-inter"
      action={
        <div className=" mt-4 flex w-full flex-col-reverse items-center justify-between  gap-3  @[42rem]:flex-row @[57rem]:mt-0">
          {/* <FilterElement
            isFiltered={isFiltered}
            filters={filters}
            updateFilter={updateFilter}
            handleReset={handleReset}
          /> */}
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
  );
}
