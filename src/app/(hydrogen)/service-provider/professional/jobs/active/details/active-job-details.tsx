'use client';

import { useRouter, useSearchParams } from 'next/navigation';
import { useState } from 'react';
import { Accordion, Button, Tab } from 'rizzui';
import { activeJobDetailsData, completeJobDetailsData } from '@/data/job-data';
import ProgressBarActive from '@/app/shared/admin/progress-bar-admin';
import Link from 'next/link';
import { routes } from '@/config/routes';
import ChunkedGrid from '@/app/shared/custom-chunked-grid';
import ViewAttachments from '@/app/shared/service-provider/details/request-details/view-attachments';
import { AnyParams } from 'uploadthing/internal/types';
import { FormProvider, useForm } from 'react-hook-form';
import AdminAttachments from '@/app/(hydrogen)/admin/requisitions/admin-attachments';
import axios from 'axios';
import { BASE_URL } from '@/lib/axios';
import toast from 'react-hot-toast';
import ViewProfessionalAttachments from './professional-attachments';
import ViewActiveJobsAdminAttachments from '@/app/shared/admin/details/active-job-details/admin-active-attachments';

export default function SpActiveJobDetailsCard({
  requestDetails,
  data,
  totalAmount,
  statusValue,
  quotationDetails,
  customerDetails,
}: {
  totalAmount: number;
  data: any;
  requestDetails: any;
  statusValue: string;
  quotationDetails: any;
  customerDetails: any;
}) {
  const searchParams = useSearchParams();
  const jobId = searchParams.get('id');

  const [isOpen, setIsOpen] = useState(false);
  const [uploads, setUploads] = useState([]);
  const [uploadsLoading, setUploadsLoading] = useState(false);
  const router = useRouter();
  const activeJobAdminUploads = data?.metadata.activeJobAdminUploads || [];

  const uploadedUrls = data?.metadata?.activeJobSpUploads || [];
  const category = requestDetails.Category;

  const structuredAttachments = uploadedUrls.map(
    (upload: { docName?: any; attachment: string }) => ({
      name: upload?.docName, // Use upload.attachment
      url: upload?.attachment, // Use upload.attachment for the URL
    })
  );

  const structuredAdminAttachments = activeJobAdminUploads.map(
    (upload: { docName: string; attachment: string }) => ({
      name: upload.docName, // Use upload.attachment
      url: upload.attachment, // Use upload.attachment for the URL
    })
  );

  const handleUploadsUpdate = (
    updatedUploads: React.SetStateAction<never[]>
  ) => {
    setUploads(updatedUploads); // Update the parent component's state
  };

  const handleUploadSpAttachments = async () => {
    setUploadsLoading(true);

    try {
      const res = await axios.patch(
        `${BASE_URL}/transactions/${jobId}`,
        {
          metadata: {
            activeJobSpUploads: uploads,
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
        toast.success('Professional attachments uploaded successfully!');
        return transaction as any;
      }
    } catch (error) {
      console.log(error);

      setUploadsLoading(false);
    }
  };

  const handleToggle = () => {
    setIsOpen(!isOpen);
  };

  const hasPendingApproval = quotationDetails.metadata.fourthTable.some(
    (item: { status: string }) => item.status === 'pending approval'
  );

  const methods = useForm();

  return (
    <>
      <FormProvider {...methods}>
        <Tab>
          <Tab.List>
            <Tab.ListItem>Progress Tracker</Tab.ListItem>
            <Tab.ListItem>Project Details</Tab.ListItem>
          </Tab.List>
          <Tab.Panels>
            <Tab.Panel>
              {hasPendingApproval ? (
                <Button
                  className="flex-end flex"
                  onClick={handleToggle}
                  disabled
                >
                  Complete Milestone
                </Button>
              ) : (
                <></>
                // <Button className="flex-end flex" onClick={handleToggle}>
                //   Complete Milestone
                // </Button>
              )}
              <ProgressBarActive
                isOpen={isOpen}
                handleToggle={handleToggle}
                totalAmount={totalAmount}
                category={category}
                statusValue={statusValue}
                quotationDetails={quotationDetails}
              />
              {/* <h4 className="mb-4">Add Attachments</h4> */}
              {/* <AdminFileUpload /> */}

              <>
                <h4 className="mb-4 mt-4">Add Attachments</h4>
                <div className="col-span-full">
                  <AdminAttachments onUploadsUpdate={handleUploadsUpdate} />
                </div>

                <div className="mt-4">
                  <Button
                    onClick={handleUploadSpAttachments}
                    isLoading={uploadsLoading}
                  >
                    Upload Attachments
                  </Button>
                </div>
              </>

              <div className="col-span-full mb-2">
                <ViewProfessionalAttachments
                  attachments={structuredAttachments}
                />
              </div>

              <div className="col-span-full mb-2">
                <ViewActiveJobsAdminAttachments
                  attachments={structuredAdminAttachments}
                />
              </div>
              <div className="flex  justify-center">
                <Link href={routes.admin.active}>
                  <Button className="mt-6">Back</Button>
                </Link>
              </div>
            </Tab.Panel>
            <Tab.Panel>
              {/* <div className="mb-4">
              <CustomerDetailsCard customerDetails={undefined} />
            </div> */}

              <div className="mb-4">
                <ChunkedGrid
                  data={data}
                  dataChunkSize={8}
                  className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-2 xl:grid-cols-2"
                  attachementsDetails={requestDetails}
                  requestDetails={requestDetails}
                  customerDetails={customerDetails}
                  fundiDetails={undefined}
                />
              </div>
              <div className="mb-4">{/* <FundiDetailsCard /> */}</div>
            </Tab.Panel>
          </Tab.Panels>
        </Tab>
      </FormProvider>
    </>
  );
}
