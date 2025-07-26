import { routes } from '@/config/routes';
import PageHeader from '@/app/shared/commons/page-header';

import {
  fetchUserTransaction,
  fetchCustomerDetails,
  getRequestDetails,
} from '@/lib/transaction.helper';
import AdminRequisitionDetailsComponent from '.';

interface PageProps {
  searchParams: any;
}

export default async function RequisitionDetailsPage({
  searchParams,
}: PageProps) {
  const requestId = searchParams.id;

  // Fetch user transaction details
  const customerRequest = await fetchUserTransaction(requestId);

  // Fetch customer details using takerId from the customerRequest
  const customerDetails = customerRequest
    ? (await fetchCustomerDetails(customerRequest.takerId)) || []
    : null;

  // Generate request details for the ChunkedGrid component
  const requestDetails = getRequestDetails(customerRequest);

  const category = requestDetails['Category'];
  const status = customerRequest.status;

  const county = requestDetails.County;

  const routeRedirect =
    status === 'draft'
      ? routes.admin.assignServiceProvider
      : routes.admin.assignServiceProvider;

  const buttonLabel =
    status === 'draft'
      ? 'Follow up'
      : category === 'professional'
        ? 'Assign Professionals'
        : category === 'fundi'
          ? 'Assign Fundis'
          : category === 'contractor'
            ? 'Assign Contractor'
            : '';

  const pageHeader = {
    title: `REQ# ${requestId.toUpperCase()}`,
    breadcrumb: [
      {
        href: routes.admin.dashboard,
        name: 'Home',
      },
      {
        href: routes.admin.requisitions,
        name: 'All requisitions',
      },
      {
        name: 'View Request',
      },
    ],
  };

  return (
    <>
      <PageHeader
        title={pageHeader.title}
        breadcrumb={pageHeader.breadcrumb}
      ></PageHeader>

      <AdminRequisitionDetailsComponent
        customerDetails={customerDetails}
        customerRequest={customerRequest}
      />
    </>
  );
}
