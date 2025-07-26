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

const filterState = {
  date: [null, null],
  status: '',
};

export default function AssignProfessionalsShopAppTable({
  className,
  hardwareAccounts,
}: {
  className?: string;
  hardwareAccounts: any;
}) {
  const [pageSize, setPageSize] = useState(7);
  const [assets, setAssets] = useState([]);
  const [selectedRowIds, setSelectedRowIds] = useState<string[]>([]); // State to hold selected row IDs
  const [loading, setLoading] = useState(false); // Loading state
  const [selectedRowPhones, setSelectedRowPhones] = useState<string[]>([]); // State for selected phone numbers
  const [selectedRowEmails, setSelectedRowEmails] = useState<string[]>([]); // State for selected emails
  const [userAssetIds, setSelectedUserAssetIds] = useState<string[]>([]);

  const searchParams = useSearchParams();
  const orderId = searchParams.get('orderId');
  const orderNumber: any = searchParams.get('orderNumber');
  const userPhone: any = searchParams.get('userPhone');
  const userEmail: any = searchParams.get('userEmail');

  const fetchedcounty: any = searchParams.get('county');
  const fetchedSubCounty: any = searchParams.get('subCounty');
  const packageType = searchParams.get('requestType');

  const GetOrder = async (id: any) => {
    const res = await axios.get(`${SHOP_APP_URL}/orderDetails?orderId=${orderId}`, {
      headers: {
        Authorization: process.env.NEXT_PUBLIC_SECRET_AUTH_TOKEN,
      },
    });

    const order = await res.data;
    if (order.success) {
      return order.data[0];
    }
    return null;
  }

  const order = GetOrder(orderId);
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
  } = useTable(hardwareAccounts, pageSize, filterState);

  // Update selectedRowIds whenever selectedRowKeys changes
  useEffect(() => {
    setSelectedRowIds(selectedRowKeys);
  }, [selectedRowKeys]);

  const newBookedRequests = {
    status: 'assigned',
    metadata: {
      bookingRequests: selectedRowIds,
      serviceProviderIds: userAssetIds,
      serviceProviderPhones: selectedRowPhones,
      serviceProviderEmails: selectedRowEmails,
    },
  };

  const assetIds = selectedRowIds;
  let responses;

  const assignServiceProviderToOrder = async (
    orderId: string,
    order: any
  ) => {
    try {
      
        const obj = selectedRowIds.map((id, index) => ({
          serviceProvider: {
            serviceProviderIds: selectedRowIds[index],
            serviceProviderPhones: selectedRowPhones[index],
            serviceProviderEmails: selectedRowEmails[index],
            serviceProviderAssetIds: userAssetIds[index],
            serviceProviderRfqs: {},
            status: 'assigned',
          },
        }));


        const existingServiceProviders =
        order.metadata?.serviceProvidersRfq || [];

        const updatedBookingRequests = [
          ...existingServiceProviders,
          obj,
        ];

        const res = await axios.patch(
          `${SHOP_APP_URL}/orders`,
          {
            orderId: orderId,
            orderNumber: orderNumber,
            metadata: {
              orderType: "designs",
              spType: "professional",
              stage: 'assigned',
              professional: {
                id: selectedRowIds[0],
                aId: userAssetIds[0],
                phone: selectedRowPhones[0],
                email: selectedRowEmails[0],
              },
              serviceProviders: obj,
              bookingRequests: updatedBookingRequests,
              serviceProviderIds: userAssetIds,
              serviceProviderRfqs: existingServiceProviders
            },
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
        'No professional selected. Please select professional to assign.'
      );
      return;
    }

    const obj = selectedRowIds.map((id, index) => ({
      serviceProvider: {
        serviceProviderIds: userAssetIds[index],
        serviceProviderPhones: selectedRowPhones[index],
        serviceProviderEmails: selectedRowEmails[index],
        serviceProviderAssetIds: selectedRowIds[index],
        serviceProviderRfqs: {},
        status: 'assigned',
      },
    }));

    setLoading(true); // Start loading

    if (orderId) {
      const result = await assignServiceProviderToOrder(orderId, order);
      if (result) {
          toast.success('Request sent, Professional stores have been assigned!');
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
      title="Fundis Register"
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
            {loading ? 'Assigning...' : 'Assign'}
          </Button>
        </div>
      </div>
    </WidgetCard2>
  );
}
