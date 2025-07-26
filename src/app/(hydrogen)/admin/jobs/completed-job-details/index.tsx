'use client';

import { AdvancedCheckbox, Button, Modal, Tab, Tooltip } from 'rizzui';
import { useState } from 'react';
// import ReviewCard from "@/app/shared/custom-reviews/review-card-view";
import ReviewCard from '@/app/shared/custom-reviews/review-card-view';
import { useRouter, useSearchParams } from 'next/navigation';
import { PiUserCircleDuotone } from 'react-icons/pi';
import ReviewForm from '@/app/shared/custom-reviews/review-form';
import ProgressBarActive from '@/app/shared/admin/progress-bar-admin';
import Link from 'next/link';
import { routes } from '@/config/routes';
import ChunkedGrid from '@/app/shared/custom-chunked-grid';
import ViewAdminActiveAttachments from '../active-job-details/active-jobs-attachments';

// const data = [
//     {
//       'Job No': '#A940312',
//     },
//     {
//       Location: 'Kome,Homabay',
//     },
//   ];

const reviewsData = [
  {
    reviewer: { name: 'Floyd Wangari' },
    date: new Date(),
    message: 'Did a good job fixing the wiring',
    role: 'Fundi',
  },
  {
    reviewer: { name: 'Joyce Wasike' },
    date: new Date(),
    message: 'Did a good job fixing the wiring',
    role: 'Customer',
  },
];

export default function SpCompleteJobDetails({
  requestDetails,
  quotationDetails,
  customerRequest,
  customerDetails,
  fundiDetails,
}: {
  fundiDetails: any;
  customerRequest: any;
  requestDetails: any;
  customerDetails: any;
  quotationDetails: any;
}) {
  const category = requestDetails.Category;

  const adminUploadedUrls =
    customerRequest.metadata.activeJobAdminUploads || [];

  const customerRatingId = customerRequest.metadata?.customerRatingId;
  const spRatingId = customerRequest.metadata?.spRatingId;
  const customerId = customerRequest.takerId;
  const fundiId = customerRequest.assetId;

  const alreadyRated = customerRequest.status === 'reviewed' ? true : false;

  const structuredAttachments = adminUploadedUrls.map(
    (upload: { docName?: string; attachment: string }) => ({
      name: upload?.docName, // Use upload.attachment
      url: upload?.attachment, // Use upload.attachment for the URL
    })
  );

  const [modalState, setModalState] = useState(false);
  const [isOpen, setIsOpen] = useState(false);
  const [status, setStatus] = useState(requestDetails.Status);

  const [viewReviewsModalState, setViewReviewsModalState] = useState(false);
  const [requestReviewsModalState, setRequestReviewsModalState] =
    useState(false);

  const searchParams = useSearchParams();

  const jobId = searchParams.get('id');
  const querystatus = searchParams.get('status');
  const router = useRouter();
  const handleToggle = () => {
    setIsOpen(!isOpen);
  };

  const handleBack = () => router.back();

  return (
    <div>
      <Modal isOpen={modalState} onClose={() => setModalState(false)}>
        <div className="p-10">
          <ReviewForm />
        </div>
      </Modal>

      <Modal
        isOpen={viewReviewsModalState}
        onClose={() => setViewReviewsModalState(false)}
      >
        <div className="p-10">
          {reviewsData.map((review, index) => (
            <ReviewCard
              key={index}
              reviewer={review?.reviewer}
              message={review?.message}
              date={review?.date}
              role={review?.role}
            />
          ))}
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
              statusValue={status}
              totalAmount={0}
              category={category}
              isOpen={false}
              quotationDetails={quotationDetails}
              handleToggle={handleToggle}
            />

            <div className="col-span-full">
              <ViewAdminActiveAttachments attachments={structuredAttachments} />
            </div>
          </Tab.Panel>

          <Tab.Panel>
            {/* <CustomerDetailsCard /> */}

            <div className="mb-4 mt-4">
              <ChunkedGrid
                data={customerRequest}
                dataChunkSize={8}
                attachementsDetails={requestDetails} // className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4"
                requestDetails={requestDetails}
                customerDetails={customerDetails}
                fundiDetails={fundiDetails}
              />
            </div>

            {/* <FundiDetailsCard /> */}

            <div className="mt-6 flex justify-center"></div>
          </Tab.Panel>
        </Tab.Panels>
      </Tab>

      <div className="flex justify-center">
        <Button className="px-8" onClick={handleBack} type="submit">
          Back
        </Button>

        {alreadyRated && (
          <Link
            href={{
              pathname: routes.admin.viewReview,
              query: {
                jobId,
                fundiId,
                customerId,
                spRatingId,
                customerRatingId,
              },
            }}
          >
            <Button className="ml-4">View Review</Button>
          </Link>
        )}

        {!alreadyRated && (
          <Link href={routes.admin.addReview}>
            <Button className="ml-4" type="submit">
              Add Review
            </Button>
          </Link>
        )}
      </div>
    </div>
  );
}
