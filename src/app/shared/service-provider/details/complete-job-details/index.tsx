'use client';

import { AdvancedCheckbox, Button, Modal, Tab, Tooltip } from 'rizzui';

import ChunkedGrid from '@/app/shared/custom-chunked-grid';

// import ReviewCard from "@/app/shared/custom-reviews/review-card-view";
import { usePathname, useRouter, useSearchParams } from 'next/navigation';
// import { PiUserCircleDuotone } from "react-icons/pi";
// import ToastButton from "@/components/buttons/toast-button";
import { routes } from '@/config/routes';
import Link from 'next/link';
import ProgressBarActive from '../../progress-bar-fundi';
// import ActiveJobDetailsAttachments from "../sp-job-details/attachments";
import CompleteJobDetailsAttachments from './attachments';
import ContractorProgressBarActive from '@/app/shared/admin/progress-bar-admin/contractor';
import { useState } from 'react';
import ViewActiveJobsAdminAttachments from '@/app/shared/admin/details/active-job-details/admin-active-attachments';
import ServiceProviderAttachments from '@/app/shared/admin/details/active-job-details/service-provider-attachments';

export default function CompleteJobDetails({
  requestDetails,
  data,
  customerDetails,
  quotationDetails,
  spRatingId,
  customerRatingId,
}: {
  data: any;
  customerDetails: any;
  requestDetails: any;
  quotationDetails: any;
  spRatingId: string;
  customerRatingId: string;
}) {
  const [isOpen, setIsOpen] = useState(false);

  const router = useRouter();
  const searchParams = useSearchParams();
  const pathname = usePathname();
  // const customerRatingId =

  const jobId = searchParams.get('id');
  const category = data.metadata.category;
  const contractor = pathname.includes('contractor');
  const professional = pathname.includes('professional');

  const handleBack = () => router.back();

  const handleToggle = () => {
    setIsOpen(!isOpen);
  };

  const activeJobAdminUploads = data?.metadata?.activeJobAdminUploads || [];
  const activeJobSpUploads = data?.metadata?.activeJobSpUploads || [];

  const structuredAttachments = activeJobAdminUploads.map(
    (upload: { docName: any; attachment: string }) => ({
      name: upload?.docName || '',
      url: upload?.attachment,
    })
  );

  const structuredSpAttachments = activeJobSpUploads.map(
    (upload: { docName: string; attachment: string }) => ({
      name: upload.docName,
      url: upload.attachment,
    })
  );

  return (
    <div>
      <Tab>
        <Tab.List>
          <Tab.ListItem>Progress Tracker</Tab.ListItem>
          <Tab.ListItem>Project Details</Tab.ListItem>
        </Tab.List>

        <Tab.Panels>
          <Tab.Panel>
            {/* <ProgressBarActive statusValue={''} /> */}
            {contractor && (
              <ContractorProgressBarActive
                totalAmount={6000000}
                category={'contractor'}
                statusValue={''}
                quotationDetails={quotationDetails}
                isOpen={isOpen}
                handleToggle={handleToggle}
              />
            )}
            {professional && (
              <ContractorProgressBarActive
                totalAmount={6000000}
                category={'professional'}
                statusValue={''}
                quotationDetails={quotationDetails}
                isOpen={isOpen}
                handleToggle={handleToggle}
              />
            )}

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
            <div className="mb-4">
              {contractor ? (
                <ChunkedGrid
                  data={data}
                  dataChunkSize={8}
                  attachementsDetails={requestDetails}
                  requestDetails={requestDetails}
                  customerDetails={customerDetails}
                  fundiDetails={undefined}
                />
              ) : (
                <ChunkedGrid
                  data={data}
                  dataChunkSize={8}
                  attachementsDetails={requestDetails}
                  requestDetails={requestDetails}
                  customerDetails={customerDetails}
                  fundiDetails={undefined}
                />
              )}
            </div>
          </Tab.Panel>
        </Tab.Panels>
      </Tab>

      <div className="mt-6 flex justify-center">
        {contractor && (
          <>
            <Button className="px-8" onClick={handleBack} type="submit">
              Back
            </Button>

            {!spRatingId && (
              <Link
                href={{
                  pathname: routes.serviceProvider.contractor.addReview,
                  query: { requestId: jobId },
                }}
              >
                <Button className="ml-4" type="submit">
                  Add Review
                </Button>
              </Link>
            )}

            {spRatingId && (
              <Link
                href={{
                  pathname: routes.serviceProvider.professional.viewReview,
                  query: { id: jobId, spRatingId, customerRatingId },
                }}
              >
                <Button className="ml-4" type="submit">
                  View Review
                </Button>
              </Link>
            )}
          </>
        )}

        {professional && (
          <>
            <Button className="px-8" onClick={handleBack} type="submit">
              Back
            </Button>

            {!spRatingId && (
              <Link
                href={{
                  pathname: routes.serviceProvider.professional.addReview,
                  query: { requestId: jobId },
                }}
              >
                <Button className="ml-4" type="submit">
                  Add Review
                </Button>
              </Link>
            )}

            {spRatingId && (
              <Link
                href={{
                  pathname: routes.serviceProvider.professional.viewReview,
                  query: { id: jobId, spRatingId, customerRatingId },
                }}
              >
                <Button className="ml-4" type="submit">
                  View Review
                </Button>
              </Link>
            )}
          </>
        )}
      </div>
    </div>
  );
}
