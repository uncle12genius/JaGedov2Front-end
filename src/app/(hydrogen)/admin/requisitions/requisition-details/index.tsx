'use client';

import { useState } from 'react';
import { routes } from '@/config/routes';
import { Button, Textarea } from 'rizzui';
import CustomerDetailsCard from '@/app/shared/admin/dashboard/customer-details';
import WidgetCard3 from '@/components/cards/widget-card3';
import { getRequestDetails } from '@/lib/transaction.helper';
import { useRouter, useSearchParams } from 'next/navigation';
import axios from 'axios';
import { BASE_URL } from '@/lib/axios';
import AdminAttachments from '../admin-attachments';
import { FormProvider, useForm } from 'react-hook-form';
import toast from 'react-hot-toast';
import ChunkedGrid from '@/app/shared/commons/custom-chunked-grid';
import ViewAdminAttachments from './view-admin-attachments';

const AdminRequisitionDetailsComponent = ({
  customerDetails,
  customerRequest,
}: {
  customerDetails: any;
  customerRequest: any;
}) => {
  const methods = useForm();

  const [notes, setNotes] = useState('');
  const [uploads, setUploads] = useState([]);
  const [loading, setLoading] = useState(false);
  const [uploadsLoading, setUploadsLoading] = useState(false);
  const bookingRequests = customerRequest.metadata.bookingRequests || [];

  const requestDetails = getRequestDetails(customerRequest);
  const category = requestDetails['Category'];
  const subCategory = requestDetails['Sub-Category'];
  const status = customerRequest.status;

  const handleUploadsUpdate = (
    updatedUploads: React.SetStateAction<never[]>
  ) => {
    setUploads(updatedUploads); // Update the parent component's state
  };

  // const routeRedirect =
  //   status === 'draft'
  //     ? routes.admin.assignServiceProvider
  //     : routes.admin.assignServiceProvider;

  const adminUploadedUrls = requestDetails?.AdminUploads || [];

  const searchParams = useSearchParams();
  const requestId = searchParams.get('id');

  const structuredAttachments = adminUploadedUrls.map(
    (upload: { docName?: any; attachment: string }) => ({
      name: upload?.docName || '', // Use upload.attachment
      url: upload?.attachment || '', // Use upload.attachment for the URL
    })
  );

  const buttonLabel =
    status === 'draft'
      ? 'Follow up'
      : status === 'assigned'
        ? 'View Assigned Service Providers'
        : category === 'professional'
          ? 'Assign Professionals'
          : category === 'fundi'
            ? 'Assign Fundis'
            : category === 'contractor'
              ? 'Assign Contractor'
              : '';

  const router = useRouter();
  const handleTextareaChange = (e: React.ChangeEvent<HTMLTextAreaElement>) => {
    setNotes(e.target.value); // Update state with textarea value
  };

  const handleUploadAdminAttachments = async () => {
    setUploadsLoading(true);

    try {
      const res = await axios.patch(
        `${BASE_URL}/transactions/${requestId}`,
        {
          metadata: {
            adminUploads: uploads,
          },
        },
        {
          headers: {
            Authorization: process.env.NEXT_PUBLIC_SECRET_AUTH_TOKEN,
          },
        }
      );

      const transaction = res.data;

      if (transaction) {
        setUploadsLoading(false);
        router.refresh();
        toast.success('Admin attachments uploaded sucessfully!');
        return transaction as any;
      }
    } catch (error) {
      console.log(error);

      setUploadsLoading(false);
    }
  };

  const handleSubmit = async () => {
    setLoading(true);

    try {
      const res = await axios.patch(
        `${BASE_URL}/transactions/${requestId}`,
        {
          metadata: {
            adminNotes: notes,
          },
        },
        {
          headers: {
            Authorization: process.env.NEXT_PUBLIC_SECRET_AUTH_TOKEN,
          },
        }
      );

      const transaction = res.data;

      if (transaction) {
        if (status === 'assigned') {
          router.push(
            `${routes.admin.assignedSps}?bookingRequests=${bookingRequests}&category=${category}&requestId=${requestId}&contractorSubCategory=${subCategory}`
          );
          setLoading(false);
        } else {
          router.push(
            `${routes.admin.assignServiceProvider}?subCounty=${requestDetails['Sub-County']}&requestId=${requestId}&requestType=${customerRequest?.metadata.packageType || 'N/A'}&category=${category}&subCategory=${requestDetails['Sub-Category']}`
          );
          setLoading(false);
        }

        return transaction as any;
      }
    } catch (error) {
      setLoading(false);
    }
  };

  return (
    <>
      <FormProvider {...methods}>
        <CustomerDetailsCard
          customerDetails={customerDetails}
          className="mt-2"
        />

        <h4 className="mb-4 mt-4">Add Attachments</h4>
        <div className="col-span-full">
          <AdminAttachments onUploadsUpdate={handleUploadsUpdate} />
        </div>

        <div className="mt-4">
          <Button
            onClick={handleUploadAdminAttachments}
            isLoading={uploadsLoading}
          >
            Upload Attachments
          </Button>
        </div>
        <div className="col-span-full  mt-4">
          <ViewAdminAttachments attachments={structuredAttachments} />
        </div>

        <div className="mt-4">
          <ChunkedGrid
            data={customerRequest}
            dataChunkSize={8}
            requestDetails={requestDetails}
          />
        </div>

        <div className="col-span-dull mb-4 mt-4">
          {/* <CollapsableJobDetails requestDetails={requestDetails} /> */}
        </div>

        <WidgetCard3
          title="NOTES"
          rounded="lg"
          className="mt-4"
          action={
            <Textarea
              size="sm"
              className="ml-12 flex-grow flex-grow self-center self-center bg-transparent text-lg"
              value={notes}
              onChange={handleTextareaChange}
            />
          }
        />

        {status !== 'draft' && (
          <div className="mt-6 flex items-center justify-center space-x-6">
            <Button isLoading={loading} onClick={handleSubmit}>
              {buttonLabel}
            </Button>
          </div>
        )}
      </FormProvider>
    </>
  );
};

export default AdminRequisitionDetailsComponent;
