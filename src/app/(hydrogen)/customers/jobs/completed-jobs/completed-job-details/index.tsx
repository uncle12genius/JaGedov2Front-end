'use client';

import { AdvancedCheckbox, Button, Modal, Tab, Tooltip } from 'rizzui';
import { useState } from 'react';
// import ReviewCard from "@/app/shared/custom-reviews/review-card-view";
import { useRouter, useSearchParams } from 'next/navigation';
import { PiUserCircleDuotone } from 'react-icons/pi';
import ReviewForm from '@/app/shared/custom-reviews/review-form';
import ProgressBarActive from '@/app/shared/admin/progress-bar-admin';
import Link from 'next/link';
import { routes } from '@/config/routes';
import ChunkedGrid from '@/app/shared/custom-chunked-grid';
import ViewAttachments from '@/app/shared/service-provider/details/request-details/view-attachments';
import ViewActiveJobsAdminAttachments from '@/app/shared/admin/details/active-job-details/admin-active-attachments';
import ServiceProviderAttachments from '@/app/shared/admin/details/active-job-details/service-provider-attachments';

// const data = [
//     {
//       'Job No': '#A940312',
//     },
//     {
//       Location: 'Kome,Homabay',
//     },
//   ];

export default function SpCompleteJobDetails({
  requestDetails,
  quotationDetails,
  isAlreadyRated,
  customerDetails,
  data,
}: {
  customerDetails: any;
  requestDetails: any;
  data: any;
  isAlreadyRated: any;
  quotationDetails: any;
}) {
  const statusValue = requestDetails.Status;
  const uploadsData = requestDetails.Uploads;
  const customerId = requestDetails.takerId;
  const fundiId = requestDetails.assetId;

  const activeJobAdminUploads = data?.metadata?.activeJobAdminUploads || [];

  const structuredAttachments = activeJobAdminUploads.map(
    (upload: { docName?: any; attachment: string }) => ({
      name: upload?.docName || '',
      url: upload.attachment,
    })
  );
  const [modalState, setModalState] = useState(false);
  const [viewReviewsModalState, setViewReviewsModalState] = useState(false);
  const [requestReviewsModalState, setRequestReviewsModalState] =
    useState(false);

  const searchParams = useSearchParams();

  const jobId = searchParams.get('id');
  const category = data?.metadata.category;
  const assetId = searchParams.get('assetId');
  const querystatus = searchParams.get('status');
  const router = useRouter();

  const handleBack = () => router.back();

  const [isOpen, setIsOpen] = useState(false);

  const activeJobSpUploads = data?.metadata?.activeJobSpUploads || [];

  const structuredSpAttachments = activeJobSpUploads.map(
    (upload: { docName: string; attachment: string }) => ({
      name: upload.docName,
      url: upload.attachment,
    })
  );

  const handleToggle = () => {
    setIsOpen(!isOpen);
  };

  return (
    <div>
      <Modal isOpen={modalState} onClose={() => setModalState(false)}>
        <div className="p-10">
          <ReviewForm />
        </div>
      </Modal>

      <Modal
        isOpen={requestReviewsModalState}
        onClose={() => setRequestReviewsModalState(false)}
      >
        <div className="p-10">
          <div className="mb-6 text-center text-lg font-semibold text-gray-900">
            Request review from?
          </div>
          <div className="text-center">Select one or more</div>
          <div className="mt-4 flex justify-center">
            <AdvancedCheckbox
              name="user"
              value="customer"
              className="mr-4"
              defaultChecked
            >
              <PiUserCircleDuotone className="mb-4 h-8 w-8" />
              <p className="font-semibold">Customer</p>
            </AdvancedCheckbox>

            <AdvancedCheckbox name="user" value="admin">
              <PiUserCircleDuotone className="mb-4 h-8 w-8" />
              <p className="font-semibold">Fundi</p>
            </AdvancedCheckbox>
          </div>
          <div className="mt-6 flex justify-center">
            {/* <ToastButton
                            title="Submit"
                            route='#'
                            message="Review Requested"
                        /> */}
            <Button onClick={() => setRequestReviewsModalState(false)}>
              Submit
            </Button>
          </div>
        </div>
      </Modal>

      <h3>JOB# {jobId}</h3>

      <Tab>
        <Tab.List>
          <Tab.ListItem>Progress Tracker</Tab.ListItem>
          <Tab.ListItem>Project Details</Tab.ListItem>
        </Tab.List>
        <Tab.Panels>
          <Tab.Panel>
            <ProgressBarActive
              statusValue={statusValue}
              isOpen={false}
              handleToggle={handleToggle}
              totalAmount={0}
              quotationDetails={quotationDetails}
            />
            <div className="col-span-full mb-2">
              <ViewActiveJobsAdminAttachments
                attachments={structuredAttachments}
              />
            </div>
            <div className="col-span-full mb-2">
              <ServiceProviderAttachments
                spCategory={category}
                attachments={structuredSpAttachments}
              />
            </div>
          </Tab.Panel>

          <Tab.Panel>
            {/* <CustomerDetailsCard /> */}

            <div className="mb-4 mt-4">
              <ChunkedGrid
                data={data}
                dataChunkSize={8}
                attachementsDetails={requestDetails} // className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4"
                requestDetails={requestDetails}
                customerDetails={customerDetails}
                fundiDetails={undefined}
              />
            </div>

            {/* <FundiDetailsCard /> */}

            <div className="mt-6 flex justify-center">
              {jobId === '3324' ? (
                <Button
                  onClick={() => setViewReviewsModalState(true)}
                  className="ml-4"
                >
                  View Reviews
                </Button>
              ) : jobId === '3325' ? (
                <Button
                  onClick={() => setRequestReviewsModalState(true)}
                  className="ml-4"
                >
                  Request Review
                </Button>
              ) : (
                <></>
              )}
            </div>
          </Tab.Panel>
        </Tab.Panels>
      </Tab>

      <div className="flex justify-center">
        <Button className="px-8" onClick={handleBack} type="submit">
          Back
        </Button>

        <Link
          href={{
            pathname: routes.customers.addReview,
            query: { jobId, fundiId, customerId, assetId },
          }}
        >
          {!isAlreadyRated && (
            <Button
              onClick={() => {
                sessionStorage.setItem(
                  'transaction',
                  JSON.stringify(requestDetails)
                );
              }}
              className="ml-4"
            >
              Add Review
            </Button>
          )}
        </Link>

        <Link
          href={{
            pathname: routes.customers.viewReview,
            query: {
              id: jobId,
              customerRatingId: isAlreadyRated,
            },
          }}
        >
          {isAlreadyRated && <Button className="ml-4">View Review</Button>}
        </Link>
      </div>
    </div>
  );
}
