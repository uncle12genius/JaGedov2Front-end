'use client';

import { useRouter, useSearchParams } from 'next/navigation';
import { useState } from 'react';
import { Button, Tab } from 'rizzui';
import Link from 'next/link';
import { routes } from '@/config/routes';
import ChunkedGrid from '@/app/shared/custom-chunked-grid';

import ContractorProgressBarActive from '@/app/shared/admin/progress-bar-admin/contractor';
import AdminAttachments from '@/app/(hydrogen)/admin/requisitions/admin-attachments';
import ViewProfessionalAttachments from '@/app/(hydrogen)/service-provider/professional/jobs/active/details/professional-attachments';
import axios from 'axios';
import { BASE_URL } from '@/lib/axios';
import toast from 'react-hot-toast';
import { FormProvider, useForm } from 'react-hook-form';
import ViewActiveJobsAdminAttachments from '@/app/shared/admin/details/active-job-details/admin-active-attachments';

export default function SpActiveJobDetailsCard({
  requestDetails,
  statusValue,
  customerDetails,
  data,
  quotationDetails,
}: {
  data: any;
  customerDetails: any;
  requestDetails: any;
  statusValue: string;
  quotationDetails: any;
}) {
  const [uploads, setUploads] = useState([]);
  const [uploadsLoading, setUploadsLoading] = useState(false);
  // const router = useRouter();
  const searchParams = useSearchParams();
  const jobId = data.id;
  const router = useRouter();

  // Safely parse the value, ensuring it's treated as an array of strings

  const [isOpen, setIsOpen] = useState(false);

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

  const activeJobAdminUploads = data?.metadata.activeJobAdminUploads || [];
  const spUploadedUrls = data?.metadata.activeJobSpUploads || [];
  const category = requestDetails.Category;

  const structuredAdminAttachments = activeJobAdminUploads.map(
    (upload: { docName: string; attachment: string }) => ({
      name: upload.docName, // Use upload.attachment
      url: upload.attachment, // Use upload.attachment for the URL
    })
  );
  const structuredSpAttachments = spUploadedUrls.map(
    (upload: { docName: string; attachment: string }) => ({
      name: upload.docName, // Use upload.attachment
      url: upload.attachment, // Use upload.attachment for the URL
    })
  );

  const handleToggle = () => {
    setIsOpen(!isOpen);
  };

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
              <Button className="flex-end flex" onClick={handleToggle}>
                Complete Milestone
              </Button>
              <ContractorProgressBarActive
                totalAmount={6000000}
                category={category}
                statusValue={statusValue}
                quotationDetails={quotationDetails}
                isOpen={isOpen}
                handleToggle={handleToggle}
              />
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
                  attachments={structuredSpAttachments}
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
