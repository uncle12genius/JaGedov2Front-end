'use client';

import { useCallback, useState, useMemo } from 'react';
import { useColumn } from '@/hooks/use-column';
import { useTable } from '@/hooks/use-table';
import ControlledTable from '@/components/controlled-table';
import { PiMagnifyingGlassBold } from 'react-icons/pi';
import { Button, Input, Modal } from 'rizzui';
import { getColumns } from './columns';
import FilterElement from './filter-element';
import WidgetCard2 from '@/components/cards/widget-card2';
import { useRouter, useSearchParams } from 'next/navigation';
import { useSession } from 'next-auth/react';
import axios from 'axios';
import { BASE_URL } from '@/lib/axios';
import toast from 'react-hot-toast';
import { routes } from '@/config/routes';
import { fetchTransactions } from '@/lib/transaction.helper';

const filterState = {
  date: [null, null],
  status: '',
};
export default function AnalyzeQuotationsTable({
  className,
  quotations,
  transactionStatus,
  customerDetails,
  bookingRequests,
  assignedSps,
  startDate,
  requestDetails,
}: {
  transactionStatus: string;
  startDate: any;
  assignedSps: any;
  customerDetails: any;
  className?: string;
  quotations: any;
  bookingRequests: any;
  requestDetails: any;
}) {
  const getparams = useSearchParams();
  const queryId = getparams.get('id');
  const categoryType = getparams.get('category');
  const [pageSize, setPageSize] = useState(7);
  const [loading, setIsLoading] = useState(false);


  console.log(customerDetails)

  const redirectRoute =
    categoryType === 'contractor'
      ? routes.admin.ViewContractorQuotationDetails
      : routes.admin.rfq;

      // console.log(requestDetails["Request Type"], "requestDetails")
      // requestDetails["Request Type"]
      // if (queryId) {
      //   const job = await fetchTransactions(queryId);
      //   console.log("job");
      //   console.log(job);
      // }
  const requestId = queryId;

  const { data: session } = useSession();

  const assetId = session?.user.metadata.assetId;

  const assignedPros = bookingRequests || [];

  const otherPros = assignedPros.filter((id: string) => id !== assetId);
  const router = useRouter();

  const [showModal, setShowModal] = useState(false);

  const handleOpenModal = () => {
    setShowModal(true);
  };



  const formattedQuotations =
    quotations?.results?.length > 0
      ? quotations.results.map((item: any, index: number) => {
        return {
          number: index + 1,
          id: item.id || '',
          date: item.createdDate || '',
          uniqueId: item.senderId || '',
          subCategory: item.metadata?.skill || '',
          requestType: `${item.metadata?.packageType}` || '',
          description: item.metadata?.description || '',
          location: item.metadata?.village || '',
          county: item.metadata?.serviceProvider.metadata.county || '',
          subCounty: item.metadata?.serviceProvider.metadata.subCounty || '',
          amount: categoryType === 'contractor' ? item.metadata?.bill?.reduce((sum: any, item: { subTotal: any; }) => sum + (item.subTotal || 0), 0) : item.metadata?.thirdTable.totalAmount,
          status: item.status || '',
          senderId: item.senderId || '',
        };
      })
      : [];


  const onHeaderCellClick = (value: string) => ({
    onClick: () => {
      handleSort(value);
    },
  });

  const onDeleteItem = useCallback((id: string) => {
    handleDelete(id);
    // eslint-disable-next-line react-hooks/exhaustive-deps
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
  } = useTable(formattedQuotations, pageSize, filterState);

  const columns = useMemo(
    () =>
      getColumns({
        data: formattedQuotations,
        sortConfig,
        checkedItems: selectedRowKeys,
        onHeaderCellClick,
        onDeleteItem,
        onChecked: handleRowSelect,
        handleSelectAll,
        jobId: queryId,
        categoryType: categoryType,
        route: redirectRoute,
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

  const selectedQuotation = formattedQuotations.find(
    (row: { id: any }) => row.id === selectedRowKeys[0]
  );

  const professionalId = selectedQuotation?.senderId;
  const selectedQuotationId = selectedQuotation?.id;

  const serviceProviderWon = assignedSps.filter(
    (sp: any) => sp.id === professionalId
  );
  const serviceProvidersLost = assignedSps.filter(
    (sp: any) => sp.id !== professionalId
  );


  const otherQuotations = formattedQuotations.filter(
    (q: { id: any }) => q.id !== selectedQuotationId
  );

  const mapToServiceProvidersLost = () => {
    return {
      serviceProvidersLost: serviceProvidersLost.map(
        (item: {
          metadata: {
            userId: string;
            firstName: any;
            lastName: any;
            email: any;
            phone: any;
          };
          id: any;
        }) => ({
          name: `${item?.metadata?.firstName ?? ''}`,
          id: item?.metadata.userId || '',
          email: item?.metadata?.email || '',
          phone: item?.metadata?.phone || '',
        })
      ),
    };
  };

  const mappedLostSps = mapToServiceProvidersLost();

  const quotationUpdateNotificationBody = {
    startdatetime: startDate,
    rfqNumber: requestId,
    serviceProviderWon: {
      name: `${serviceProviderWon[0]?.metadata?.firstName ?? ''} ${serviceProviderWon[0]?.metadata?.lastName ?? ''}`,
      id: serviceProviderWon[0]?.metadata.userId || '',
      email: serviceProviderWon[0]?.metadata?.email || '',
      phone: serviceProviderWon[0]?.metadata?.phone || '',
    },
    serviceProvidersLost: mappedLostSps.serviceProvidersLost,

    customer: {
      name: `${customerDetails?.firstname || ''} `,
      id: customerDetails?.id || '',
      email: customerDetails?.email || '',
      phone: customerDetails?.metadata.phone || '',
    },
  };


  const handleSubmit = async () => {
    if (transactionStatus === 'assigned quotation') {
      toast.error(
        'A quotation for this job has already been submitted to the Customer!'
      );
      setShowModal(false)
      return;
    }

    setIsLoading(true);
    try {
      
      if (requestDetails["Request Type"] === "Managed by Self") {
        await axios.patch(
          `${BASE_URL}/transactions/${requestId}`,
          {
            assetId: professionalId,
            status: 'active',
            metadata: {
              serviceProviderName: `${serviceProviderWon[0]?.metadata?.firstName ?? ''}`,
              assignedTo: professionalId,
              wonQuotation: selectedQuotationId,
            },
          },
          {
            headers: {
              Authorization: process.env.NEXT_PUBLIC_SECRET_AUTH_TOKEN,
            },
          }
        );
      } else if (requestDetails["Request Type"] === "Managed by Jagedo") {
        await axios.patch(
          `${BASE_URL}/transactions/${requestId}`,
          {
            assetId: professionalId,
            status: 'assigned quotation',
            metadata: {
              serviceProviderName: `${serviceProviderWon[0]?.metadata?.firstName ?? ''}`,
              assignedTo: professionalId,
              wonQuotation: selectedQuotationId,
            },
          },
          {
            headers: {
              Authorization: process.env.NEXT_PUBLIC_SECRET_AUTH_TOKEN,
            },
          }
        );
      }


      // Send notifications to won and lost service providers
      try {
        await axios.post(
          `${process.env.NEXT_PUBLIC_DOMAIN}/sendBidOutcomeNotifications`,
          quotationUpdateNotificationBody
        );
        toast.success('Service Providers notified!');
      } catch (error) {
        console.error('Error sending notifications:', error);
        throw new Error('Notification step failed'); // Rethrow to stop execution
      }

      const updateQuotationStatuses = async () => {
        try {
          // Update the won bid status for the selected quotation
          await axios.patch(
            `${BASE_URL}/messages/${selectedQuotationId}`,
            {
              metadata: {
                status: 'won bid',
              },
            },
            {
              headers: {
                Authorization: process.env.NEXT_PUBLIC_SECRET_AUTH_TOKEN,
              },
            }
          );

          // Update other quotations to "lost bid"
          const patchRequests = otherQuotations.map(async (quotation: any) => {
            const res = await axios.patch(
              `${BASE_URL}/messages/${quotation.id}`,
              {
                metadata: {
                  status: 'lost bid',
                },
              },
              {
                headers: {
                  Authorization: process.env.NEXT_PUBLIC_SECRET_AUTH_TOKEN,
                },
              }
            );
            return res.data;
          });

          await Promise.all(patchRequests);
          toast.success('Quotation submitted Successfully!');
          router.refresh()
        } catch (error) {
          console.error('Error updating quotations:', error);
          throw new Error('Quotation update step failed'); // Ensure this fails the entire flow
        }
      };

      await updateQuotationStatuses();
      setShowModal(false)

      router.push(routes.admin.dashboard);
    } catch (error) {
      alert(
        'An error occurred while processing the request. Please try again.'
      );
      setShowModal(false)
    } finally {
      setIsLoading(false);
      setShowModal(false)// Ensure the loading state is always reset
    }
  };

  const { visibleColumns } = useColumn(columns);

  return (
    <WidgetCard2
      className={className}
      headerClassName="mb-2 items-start flex-col @[57rem]:flex-row @[57rem]:items-center"
      actionClassName="grow @[57rem]:ps-11 ps-0 items-center w-full @[42rem]:w-full @[57rem]:w-auto "
      title="Analyze Quotations"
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
        variant="bordered"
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

      <Modal isOpen={showModal} onClose={() => setShowModal(false)}>
        <div className="mx-auto max-w-lg rounded-lg bg-white p-8 text-center shadow-lg">
          <p className="text-1xl mb-6 text-gray-600">
            Are you sure you want to submit this quotation? Please review the
            details before proceeding. Once submitted, this quotation will be
            sent to the customer for approval.
          </p>
          <Button
            isLoading={loading}
            className="mr-6 mt-4 rounded bg-blue-500 px-6 py-2 font-medium text-white transition-all hover:bg-blue-600"
            onClick={handleSubmit}
          >
            Confirm Selection
          </Button>
          <Button
            className="mt-4 rounded  px-6 py-2 font-medium text-blue-500 transition-all "
            onClick={() => setShowModal(false)}
            variant="outline"
          >
            Cancel
          </Button>
        </div>
      </Modal>
      <div className="mt-6">
        <Button
          onClick={handleOpenModal}
          disabled={selectedRowKeys.length === 0} // Disable if no row is selected
        >
          Submit Quotation
        </Button>
      </div>
    </WidgetCard2>
  );
}
