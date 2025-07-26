'use client';

import ActiveJobDetailsCard from '../customers-job-details';
import SpActiveJobsTable from '@/app/shared/service-provider/tables/sp-active-jobs-table/professional';
import { metaObject } from '@/config/site.config';
import { Button, Modal, Tab, Progressbar, Loader } from 'rizzui';
import Link from 'next/link';
import cn from '@/utils/class-names';
import ProgressBarActive from '@/app/shared/service-provider/progress-bar-fundi';
import { routes } from '@/config/routes';
import CustomProgressBar from '@/app/shared/custom-progress-bar';
import { useState } from 'react';
import ViewAttachments from '@/app/shared/service-provider/details/request-details/view-attachments';
import { PiCheckCircle } from 'react-icons/pi';
import { useRouter, useSearchParams } from 'next/navigation';
import toast from 'react-hot-toast';
import axios, { BASE_URL } from '@/lib/axios';
import Timeline from '../../commons/timeline';
import FundiDetailsCard from '../../admin/jobs/fundi-details';
import ServiceProviderAttachments from '../../admin/details/active-job-details/service-provider-attachments';

type PageProps = {
  className: string;
  requests: any;
  customerRequest: any;
  fundiDetails: any;
};

export default function JobDetailsComponent({
  className,
  requests,
  customerRequest,
  fundiDetails,
}: PageProps) {
  const statusValue = requests.Status;
  const category = customerRequest?.metadata.category;

  const router = useRouter();

  const fundiTimelineData = [
    {
      title: 'Start',
      text: '',
      hightlightedText: '',
      date: requests['Start Date'],
      icon: <PiCheckCircle className="h-6 w-6 text-blue" />,
      status: 'ongoing',
    },
    {
      title: 'Stop',
      text: '',
      hightlightedText:
        statusValue === 'approved'
          ? 'Approved'
          : statusValue === 'active'
            ? 'Ongoing'
            : 'Waiting Approval',
      date: requests['End Date'],
      icon: (
        <PiCheckCircle
          className={`h-6 w-6 ${
            statusValue === 'approved'
              ? 'text-green'
              : statusValue === 'active'
                ? 'text-blue'
                : 'text-orange'
          }`}
        />
      ),
      status: statusValue,
    },
  ];

  const [approvalModalState, setApprovalModalState] = useState(false);
  const [status, setStatus] = useState(requests.Status);
  const [loading, setLoading] = useState(false);

  const searchParams = useSearchParams();
  const jobId = searchParams.get('id');
  const activeJobSpUploads =
    customerRequest?.metadata?.activeJobSpUploads || [];

  const structuredSpAttachments = activeJobSpUploads.map(
    (upload: { docName: string; attachment: string }) => ({
      name: upload.docName,
      url: upload.attachment,
    })
  );
  const handleCompleteMilestone = async () => {
    setLoading(true); // Show loader
    try {
      const updateTransactionResponse = await axios.patch(
        `${BASE_URL}/transactions/${jobId}`,
        {
          status: 'approved',
        },
        {
          headers: {
            Authorization: process.env.NEXT_PUBLIC_SECRET_AUTH_TOKEN,
          },
        }
      );

      if (updateTransactionResponse.status === 200) {
        toast.success(<p>Request Approved... The Job is now completed.</p>);
        setStatus('approved');
        setApprovalModalState(false);
        router.push(routes.customers.complete);
      } else {
        toast.error(<p>Something went wrong. Please try again.</p>);
      }
    } catch (error) {
      toast.error(<p>Failed to update the Job. Please try again later.</p>);
    } finally {
      setLoading(false); // Hide loader after request completes
    }
  };

  const uploadsData = requests?.Uploads || [];

  const structuredAttachments = uploadsData.map(
    (upload: { docName: any; attachment: string }) => ({
      name: upload?.docName || '', // Use upload.attachment
      url: upload?.attachment || '', // Use upload.attachment for the URL
    })
  );

  return (
    <>
      <Tab>
        <Tab.List className="flex flex-col gap-2 sm:flex-row sm:gap-4">
          <Tab.ListItem className="flex-grow text-center">
            Progress Tracker
          </Tab.ListItem>
          <Tab.ListItem className="flex-grow text-center">
            Project Details
          </Tab.ListItem>
        </Tab.List>
        <Tab.Panels>
          <Tab.Panel>
            <div className="mb-8 flex justify-end">
              <Button
                className="mr-4"
                onClick={() => setApprovalModalState(true)}
              >
                Confirm Job Completed
              </Button>
            </div>
            <div className="w-full max-w-screen-lg">
              <Timeline data={fundiTimelineData} order="desc" />
            </div>
            <Modal
              isOpen={approvalModalState}
              onClose={() => setApprovalModalState(false)}
            >
              <div className="p-10">
                <p className="text-center text-lg font-semibold">
                  Do you confirm completion of this job?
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
                    onClick={() => setApprovalModalState(false)}
                    className="ml-4 w-32"
                  >
                    No
                  </Button>
                </div>
              </div>
            </Modal>
            <ViewAttachments attachments={structuredAttachments} />

            <div className="col-span-full mb-2">
              <ServiceProviderAttachments
                spCategory={category}
                attachments={structuredSpAttachments}
              />
            </div>
          </Tab.Panel>

          <Tab.Panel>
            <div
              className={cn(
                'grid grid-cols-1 gap-4 sm:grid-cols-1 lg:grid-cols-2 xl:gap-6',
                className
              )}
            >
              <div className="col-span-2">
                <FundiDetailsCard fundiDetails={fundiDetails} />
              </div>
              <div className="col-span-2">
                <ActiveJobDetailsCard
                  fundiDetails={fundiDetails}
                  customerRequest={customerRequest}
                  transactionDetails={requests}
                />
                <div className="flex justify-center">
                  <Link href={routes.customers.active}>
                    <Button className="mt-6">Back</Button>
                  </Link>
                </div>
              </div>
            </div>
          </Tab.Panel>
        </Tab.Panels>
      </Tab>
    </>
  );
}
