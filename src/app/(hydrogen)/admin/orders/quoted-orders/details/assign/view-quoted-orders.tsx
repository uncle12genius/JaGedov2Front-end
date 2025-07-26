'use client';

import { useCallback, useState, useMemo, useEffect } from 'react';
import { useColumn } from '@/hooks/use-column';
import { useTable } from '@/hooks/use-table';
import ControlledTable from '@/components/controlled-table';
import { PiMagnifyingGlassBold } from 'react-icons/pi';
import { Button, Input, Loader } from 'rizzui'; // Import Loader from rizzui
import { getColumns } from './columns';
import FilterElement from './filter-elements';
import WidgetCard2 from '@/components/cards/widget-card2';
import apiRequest from '@/lib/apiService';
import { useRouter, useSearchParams } from 'next/navigation';
import axios from 'axios';
import { BASE_URL, SHOP_APP_URL } from '@/lib/axios';
import { routes } from '@/config/routes';
import toast from 'react-hot-toast';
import { serviceProviders } from '@/config/enums';
import { metadata } from '@/app/layout';

const filterState = {
  date: [null, null],
  status: '',
};

export default function CustomerQuotedOrders({
  order,
  hardwareAccounts,
  className,
}: {
  order: any;
  hardwareAccounts: any;
  className?: string;
}) {
  const [pageSize, setPageSize] = useState(10);
  const [assets, setAssets] = useState([]);
  const [selectedRowIds, setSelectedRowIds] = useState<string[]>([]); // State to hold selected row IDs
  const [loading, setLoading] = useState(false); // Loading state
  const [selectedRowPhones, setSelectedRowPhones] = useState<string[]>([]); // State for selected phone numbers
  const [selectedRowEmails, setSelectedRowEmails] = useState<string[]>([]); // State for selected emails
  const [userAssetIds, setSelectedUserAssetIds] = useState<string[]>([]);

  const searchParams = useSearchParams();
  const orderId = searchParams.get('orderId');
  const orderNumber: any = searchParams.get('orderNumber');

  const fetchedcounty: any = searchParams.get('county');
  const fetchedSubCounty: any = searchParams.get('subCounty');
  const packageType = searchParams.get('requestType');
  console.log(order, 'order');
  const serviceProviders = order.metadata?.serviceProviders;
  const sp = order.metadata?.contractor ?? order.metadata?.professional ?? order.metadata?.hardware ?? order.metadata?.fundi ?? {};
  const spType = order.metadata?.contractor
    ? 'Contractor'
    : order.metadata?.professional
      ? 'Professional'
      : order.metadata?.hardware
        ? 'Hardware'
        : order.metadata?.fundi
          ? 'Fundi'
          : '';

  let title = `${spType} Register`;

  console.log(spType, 'spType');
  const transformedServiceProviders = serviceProviders.map((provider: any, index: number) => {
    return {
      key: index + 1,
      id: provider.serviceProvider.id,
      phone: provider.serviceProvider.serviceProviderPhones,
      email: provider.serviceProvider.serviceProviderEmails,
      assetId: provider.serviceProvider.serviceProviderAssetIds,
      shippingFee: provider.serviceProvider.shippingFee || 0,
      userId: provider.serviceProvider.serviceProviderIds,
      status: provider.serviceProvider.status,
      total: (parseInt(provider.serviceProvider.shippingFee) || 0) + (parseInt(order.grandTotal) || 0),
      grandTotal: order.grandTotal,
    };
  });

  const router = useRouter();

  const onHeaderCellClick = (value: string) => ({
    onClick: () => {
      handleSort(value);
    },
  });

  const onDeleteItem = useCallback((id: string) => {
    handleDelete(id);
  }, []);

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
  } = useTable(transformedServiceProviders, pageSize, filterState);

  // Update selectedRowIds whenever selectedRowKeys changes
  useEffect(() => {
    setSelectedRowIds(selectedRowKeys);
  }, [selectedRowKeys]);


  const assignServiceProviderToOrder = async (
    orderId: string,
    order: any
  ) => {
    try {

      const updatedServiceProviders = order.metadata?.serviceProviders.map((provider: any, index: any) => {
        if (provider.serviceProvider.id === selectedRowIds[0]) {
          return {
            ...provider,
            serviceProvider: {
              ...provider.serviceProvider,
              status: 'won bid',
            },
          };
        } else {
          return {
            ...provider,
            serviceProvider: {
              ...provider.serviceProvider,
              status: 'lost bid',
            },
          }
        }
        return provider;
      });

      const updatedMetadata = {
        ...order.metadata,
        stage: 'customerpayment',
        serviceProviders: updatedServiceProviders,
        selectedServiceProvider: selectedRowIds[0],
        selectedServiceProviderAssetId: order.metadata?.serviceProviders[selectedRowIds[0]].serviceProvider.serviceProviderIds,
        selectedServiceProviderUserId: order.metadata?.serviceProviders[selectedRowIds[0]].serviceProvider.serviceProviderAssetIds,
      };

      if (spType === 'Hardware') {
        updatedMetadata.hardware = {
          ...order.metadata?.hardware,
          id: order.metadata?.serviceProviders[selectedRowIds[0]].serviceProvider.serviceProviderIds,
          aId: order.metadata?.serviceProviders[selectedRowIds[0]].serviceProvider.serviceProviderAssetIds,
          phone: order.metadata?.serviceProviders[selectedRowIds[0]].serviceProvider.serviceProviderPhones,
          email: order.metadata?.serviceProviders[selectedRowIds[0]].serviceProvider.serviceProviderEmails,
          shippingFee: order.metadata?.serviceProviders[selectedRowIds[0]].serviceProvider.shippingFee,
        };
      } else if (spType === 'Contractor') {
        updatedMetadata.contractor = {
          ...order.metadata?.contractor,
          id: order.metadata?.serviceProviders[selectedRowIds[0]].serviceProvider.serviceProviderIds,
          aId: order.metadata?.serviceProviders[selectedRowIds[0]].serviceProvider.serviceProviderAssetIds,
          phone: order.metadata?.serviceProviders[selectedRowIds[0]].serviceProvider.serviceProviderPhones,
          email: order.metadata?.serviceProviders[selectedRowIds[0]].serviceProvider.serviceProviderEmails,
          shippingFee: order.metadata?.serviceProviders[selectedRowIds[0]].serviceProvider.shippingFee,
        };
      } else if (spType === 'Professional') {
        updatedMetadata.professional = {
          ...order.metadata?.professional,
          status: 'won bid',
          stage: 'review',
          id: order.metadata?.serviceProviders[selectedRowIds[0]].serviceProvider.serviceProviderIds,
          aId: order.metadata?.serviceProviders[selectedRowIds[0]].serviceProvider.serviceProviderAssetIds,
          phone: order.metadata?.serviceProviders[selectedRowIds[0]].serviceProvider.serviceProviderPhones,
          email: order.metadata?.serviceProviders[selectedRowIds[0]].serviceProvider.serviceProviderEmails,
          shippingFee: order.metadata?.serviceProviders[selectedRowIds[0]].serviceProvider.shippingFee,
        };
      } else if (spType === 'Fundi') {
        updatedMetadata.fundi = {
          ...order.metadata?.fundi,
          status: 'won bid',
          stage: 'review',
          id: order.metadata?.serviceProviders[selectedRowIds[0]].serviceProvider.serviceProviderIds,
          aId: order.metadata?.serviceProviders[selectedRowIds[0]].serviceProvider.serviceProviderAssetIds,
          phone: order.metadata?.serviceProviders[selectedRowIds[0]].serviceProvider.serviceProviderPhones,
          email: order.metadata?.serviceProviders[selectedRowIds[0]].serviceProvider.serviceProviderEmails,
          shippingFee: order.metadata?.serviceProviders[selectedRowIds[0]].serviceProvider.shippingFee,
        };
      }
      console.log(updatedMetadata, 'updatedMetadata');
      const res = await axios.patch(
        `${SHOP_APP_URL}/orders`,
        {
          orderId: orderId,
          orderNumber: orderNumber,
          metadata: updatedMetadata,
        },
        {
          headers: {
            Authorization: process.env.NEXT_PUBLIC_SECRET_AUTH_TOKEN,
          },
        }
      );

      // Update the local state (if necessary)
      setAssets(res.data);

      if (assets) {
        return assets as any;
      }

      // const responses = await Promise.all(patchRequests);
    } catch (error) {
      console.error('Error updating assets:', error);
    }
  };

  useEffect(() => {
    const selectedPhones = hardwareAccounts
      .filter((professional: any) => {
        return selectedRowKeys.includes(professional.id);
      })
      .map((professional: any) => professional.phone);
    const selectedEmails = hardwareAccounts
      .filter((professional: any) => selectedRowKeys.includes(professional.id))
      .map((professional: any) => professional.email);

    const selectedAssetUserIds = hardwareAccounts
      .filter((professional: any) => selectedRowKeys.includes(professional.id))
      .map((professional: any) => professional.userId);

    setSelectedUserAssetIds(selectedAssetUserIds);
    setSelectedRowIds(selectedRowKeys);
    setSelectedRowPhones(selectedPhones);
    setSelectedRowEmails(selectedEmails);
  }, [selectedRowKeys, hardwareAccounts]);

  const handleAssign = async () => {
    if (selectedRowIds.length === 0) {
      toast.error(
        `No ${spType} selected. Please select hardware to assign.`
      );
      return;
    }

    if (selectedRowIds.length > 1) {
      toast.error(
        `Select only one ${spType}.`
      );
      return;
    }

    // setLoading(true); // Start loading
    const updatedServiceProviders = order.metadata?.serviceProviders.map((provider: any, index: any) => {
      if (provider.serviceProvider.id === selectedRowIds[0]) {
        return {
          ...provider,
          serviceProvider: {
            ...provider.serviceProvider,
            status: 'won bid',
          },
        };
      } else {
        return {
          ...provider,
          serviceProvider: {
            ...provider.serviceProvider,
            status: 'lost bid',
          },
        }
      }
      return provider;
    });

    if (orderId) {
      const result = await assignServiceProviderToOrder(orderId, order);
      if (result) {
        toast.success('Request for payment sent sent!');
        router.push(routes.admin.dashboard);
      } else {
        console.error('assets update failed');
        toast.error('Assignment failed please try again later');
      }
      setLoading(false); // End loading
    } else {
      console.error('Order ID is null');
      toast.error('Order ID is missing. Please try again.');
    }


  };

  const columns = useMemo(
    () =>
      getColumns({
        data: hardwareAccounts,
        sortConfig,
        checkedItems: selectedRowKeys,
        onHeaderCellClick,
        onDeleteItem,
        onChecked: handleRowSelect,
        handleSelectAll,
      }),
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
      title={title}
      titleClassName="whitespace-nowrap font-inter"
      action={
        <div className=" mt-4 flex w-full flex-col-reverse items-center justify-between  gap-3  @[42rem]:flex-row @[57rem]:mt-0">
          {/* <FilterElement
            isFiltered={isFiltered}
            filters={filters}
            updateFilter={updateFilter}
            handleReset={handleReset}
          /> */}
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

      {loading && (
        <div className="absolute inset-0 z-50 flex items-center justify-center bg-gray-200 bg-opacity-50">
          <Loader /> {/* Use the Loader from rizzui */}
        </div>
      )}

      <div className="mt-6">
        <div className="mt-6">
          <Button
            onClick={handleAssign}
            disabled={loading || selectedRowIds.length === 0}
          >
            {loading ? 'Sending...' : 'Send to Customer'}
          </Button>
        </div>
      </div>
    </WidgetCard2>
  );
}
