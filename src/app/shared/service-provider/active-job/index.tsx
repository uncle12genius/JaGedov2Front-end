'use client';

import ActiveJobDetailsCard from '@/app/shared/service-provider/details/sp-job-details';
import { Button, Loader, Modal, Tab } from 'rizzui';
import cn from '@/utils/class-names';
import ProgressBarActive from '@/app/shared/service-provider/progress-bar-fundi';
import { useState } from 'react';
// import ActiveJobDetailsAttachments from '@/app/shared/service-provider/details/sp-job-details/attachments';
import toast from 'react-hot-toast';
import { useRouter, useSearchParams } from 'next/navigation';
import axios from 'axios';
import { BASE_URL } from '@/lib/axios';
import AdminAttachments from '@/app/(hydrogen)/admin/requisitions/admin-attachments';
import { FormProvider, useForm } from 'react-hook-form';
import ViewProfessionalAttachments from '@/app/(hydrogen)/service-provider/professional/jobs/active/details/professional-attachments';
import ViewActiveJobsAdminAttachments from '../../admin/details/active-job-details/admin-active-attachments';

// export const metadata = {
//     ...metaObject(),
//   };

type PageProps = {
  className: string;
  jobs: any;
  customerDetails: any;
};

export default function SpActiveJobComponent({
  className,
  jobs,
  customerDetails,
}: PageProps) {
  const [modalState, setModalState] = useState(false);
  const [status, setStatus] = useState(jobs.status);
  const router = useRouter();
  const searchParams = useSearchParams();
  const jobId = searchParams.get('id');
  const [loading, setLoading] = useState(false);
  const [uploads, setUploads] = useState([]);
  const [uploadsLoading, setUploadsLoading] = useState(false);

  const handleBackBtn = () => router.back();

  const uploadedUrls = jobs?.metadata?.activeJobSpUploads || [];

  const structuredAttachments = uploadedUrls.map(
    (upload: { docName: any; attachment: string }) => ({
      name: upload?.docName || '', // Use upload.attachment
      url: upload?.attachment || '', // Use upload.attachment for the URL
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

      setUploadsLoading(false);
    }
  };
  const handleCompleteMilestone = async () => {
    setLoading(true); // Show loader
    try {
      const updateTransactionResponse = await axios.patch(
        `${BASE_URL}/transactions/${jobId}`,
        {
          status: 'pending approval',
        },
        {
          headers: {
            Authorization: process.env.NEXT_PUBLIC_SECRET_AUTH_TOKEN,
          },
        }
      );

      if (updateTransactionResponse.status === 200) {
        toast.success(<p>Request Sent... Awaiting approval.</p>);
        setStatus('pending approval');
        setModalState(false);
      } else {
        toast.error(<p>Something went wrong. Please try again.</p>);
      }
    } catch (error) {
      toast.error(<p>Approval Request Failed. Please try again later.</p>);
    } finally {
      setLoading(false); // Hide loader after request completes
    }
  };

  const request = {
    Category: jobs.metadata.category,
    'Sub-Category': jobs.metadata.skill,
    'Request Type': jobs.metadata.packageType,
    County: jobs.metadata.county,
    'Sub-County': jobs.metadata.subCounty,
    'Estate/Village': jobs.metadata.village,
    'Request Date': jobs?.startDate
      ? new Date(jobs?.startDate).toLocaleString('en-US', {
          month: 'long',
          day: 'numeric',
          year: 'numeric',
          hour: 'numeric',
          minute: '2-digit',
          hour12: true,
        })
      : 'N/A',
    Status: jobs.status,
    'Start Date': jobs?.startDate
      ? new Date(jobs?.startDate).toLocaleString('en-US', {
          month: 'long',
          day: 'numeric',
          year: 'numeric',
          hour: 'numeric',
          minute: '2-digit',
          hour12: true,
        })
      : 'N/A',
    'End Date': jobs?.endDate
      ? new Date(jobs?.endDate).toLocaleString('en-US', {
          month: 'long',
          day: 'numeric',
          year: 'numeric',
          hour: 'numeric',
          minute: '2-digit',
          hour12: true,
        })
      : 'N/A',
    'Invoice Number': jobs.id.toUpperCase(),
    'Payment Status': jobs.metadata.paymentStatus,
    Amount: jobs.metadata.amount,
    Uploads: jobs.metadata.uploads,
    AdminUploads: jobs.metadata.adminUploads,
  };

  const activeJobAdminUploads = jobs?.metadata.activeJobAdminUploads || [];

  const structuredAdminAttachments = activeJobAdminUploads.map(
    (upload: { docName: string; attachment: string }) => ({
      name: upload.docName, // Use upload.attachment
      url: upload.attachment, // Use upload.attachment for the URL
    })
  );

  const methods = useForm();

  return (
    <>
      <FormProvider {...methods}>
        <div className="flex justify-between">
          <h3 className="mb-4">JOB # {jobId?.toUpperCase()}</h3>
          <div className="">
            {status !== 'approved' && status !== 'pending approval' && (
              <Button onClick={handleCompleteMilestone}>Complete Job</Button>
            )}
          </div>
        </div>

        <div
          className={cn('xl:gap-15 grid grid-cols-1 lg:grid-cols-1', className)}
        >
          <Modal isOpen={modalState} onClose={() => setModalState(false)}>
            <div className="p-10">
              <p className="text-center text-lg font-semibold">
                Do you confirm completion of this milestone?
              </p>

              <div className="mt-6 flex justify-center">
                {loading ? (
                  <Loader size="sm" />
                ) : (
                  <Button onClick={handleCompleteMilestone} className="w-32">
                    Yes
                  </Button>
                )}
                <Button
                  variant="outline"
                  onClick={() => setModalState(false)}
                  className="ml-4 w-32"
                >
                  No
                </Button>
              </div>
            </div>
          </Modal>

          <Tab>
            <Tab.List>
              <Tab.ListItem>Progress Tracker</Tab.ListItem>
              <Tab.ListItem>Project Details</Tab.ListItem>
            </Tab.List>

            <Tab.Panels>
              <Tab.Panel>
                <ProgressBarActive statusValue={status} />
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
              </Tab.Panel>
              <Tab.Panel>
                <ActiveJobDetailsCard
                  customerDetails={customerDetails}
                  requestDetails={request}
                  data={jobs}
                />
              </Tab.Panel>
            </Tab.Panels>
          </Tab>

          <div className="flex  justify-center">
            <Button className="mt-6" onClick={handleBackBtn}>
              Back
            </Button>
          </div>
        </div>
      </FormProvider>
    </>
  );
}
