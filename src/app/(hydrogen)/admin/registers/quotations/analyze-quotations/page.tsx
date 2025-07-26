import ReportComponent from '@/app/shared/admin/report';
import { metaObject } from '@/config/site.config';
import apiRequest from '@/lib/apiService';
import {
  fetchUserTransaction,
  getRequestDetails,
} from '@/lib/transaction.helper';

export const metadata = {
  ...metaObject('Admin Req'),
};

export default async function AdminRequisitionsPage({
  searchParams,
}: {
  searchParams: any;
}) {
  const requestId = searchParams.id;
  // Fetch user transaction details
  const transaction = await fetchUserTransaction(requestId);

  // Fetch customer details using takerId from the customerRequest
  // const customerDetails = customerRequest
  //   ? await fetchCustomerDetails(customerRequest.takerId)
  //   : null;

  // Generate request details for the ChunkedGrid component
  const requestDetails = getRequestDetails(transaction);
  const quotationsArray = transaction?.metadata?.quotations;
  const bookingRequests = transaction?.metadata?.bookingRequests;

  const startDate = transaction.startDate;



  const fetchSpDetails = async () => {
    if (!quotationsArray) {
      console.error('Request transaction ID is missing');
      return null;
    }

    try {
      const customer = await apiRequest({
        method: 'GET',
        endpoint: `/users/${transaction.assetId}`,
      });

      return customer;
    } catch (error) {
      console.error('Error fetching request details:', error);
      // Handle error accordingly
      return null;
    }
  };


  const fetchQuotations = async () => {
    if (!quotationsArray) {
      console.error('Request transaction ID is missing');
      return null;
    }

    try {
      const quotations = await apiRequest({
        method: 'GET',
        endpoint: `/messages?topicId=${requestId}&id=${quotationsArray}`,
      });

      return quotations;
    } catch (error) {
      console.error('Error fetching request details:', error);
      // Handle error accordingly
      return null;
    }
  };

  const fetchAssignedServiceProviders = async () => {
    try {
      const sps = await apiRequest({
        method: 'GET',
        endpoint: `/assets?id=${bookingRequests}`,
      });

      return sps;
    } catch (error) {
      console.error('Error fetching request details:', error);
      // Handle error accordingly
      return null;
    }
  };

  const serviceProviders = await fetchAssignedServiceProviders();

  const assignedSps = serviceProviders.results;

  const fetchCustomerDetails = async () => {
    if (!quotationsArray) {
      console.error('Request transaction ID is missing');
      return null;
    }

    try {
      const customer = await apiRequest({
        method: 'GET',
        endpoint: `/users/${transaction.takerId}`,
      });

      return customer;
    } catch (error) {
      console.error('Error fetching request details:', error);
      // Handle error accordingly
      return null;
    }
  };



  const quotations = (await fetchQuotations()) || [];
  const transactionStatus = transaction.status;

  const customerDetails = await fetchCustomerDetails();
  const spDetails = await fetchSpDetails()

  console.log(spDetails, 'duni detains')

  return (
    <div className="@container">
      <div className="grid grid-cols-1">
        <ReportComponent
          transactionStatus={transactionStatus}
          data={transaction}
          startDate={startDate}
          assignedSps={assignedSps}
          customerDetails={customerDetails}
          spDetails={spDetails}
          requestDetails={requestDetails}
          quotations={quotations}
          bookingRequests={bookingRequests}
          className=""
        />
      </div>
    </div>
  );
}
