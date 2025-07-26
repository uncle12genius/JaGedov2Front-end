'use client';

import { usePathname, useRouter, useSearchParams } from 'next/navigation';
import { useState } from 'react';
import { Button, Tab } from 'rizzui';
import ProgressBarActive from '../../progress-bar-admin';
import Link from 'next/link';
import { routes } from '@/config/routes';
import ChunkedGrid from '@/app/shared/custom-chunked-grid';
import ContractorProgressBarActive from '../../progress-bar-admin/contractor';
import AdminAttachments from '@/app/(hydrogen)/admin/requisitions/admin-attachments';
import axios from 'axios';
import { BASE_URL } from '@/lib/axios';
import toast from 'react-hot-toast';
import { FormProvider, useForm } from 'react-hook-form';
import ViewActiveJobsAdminAttachments from './admin-active-attachments';
import ViewProfessionalAttachments from '@/app/(hydrogen)/service-provider/professional/jobs/active/details/professional-attachments';
import ServiceProviderAttachments from './service-provider-attachments';

export default function ActiveJobDetailsCard({
  requestDetails,
  fundiDetails,
  totalAmount,
  statusValue,
  data,
  customerDetails,
  quotationDetails,
}: {
  totalAmount: number;
  fundiDetails: any;
  requestDetails: any;
  customerDetails: any;
  data: any;
  statusValue: string;
  quotationDetails: any;
}) {
  // const router = useRouter();
  const searchParams = useSearchParams();
  const pathname = usePathname();
  const router = useRouter();
  const jobId = searchParams.get('id');

  // Safely parse the value, ensuring it's treated as an array of strings

  const [isOpen, setIsOpen] = useState(false);
  const [uploads, setUploads] = useState([]);
  const [uploadsLoading, setUploadsLoading] = useState(false);

  // const adminUploadedUrls = requestDetails?.AdminUploads || [];
  const activeJobSpUploads = data?.metadata?.activeJobSpUploads || [];

  const category = requestDetails.Category;

  const handleUploadsUpdate = (
    updatedUploads: React.SetStateAction<never[]>
  ) => {
    setUploads(updatedUploads); // Update the parent component's state
  };

  const handleUploadAdminAttachments = async () => {
    setUploadsLoading(true);

    try {
      const res = await axios.patch(
        `${BASE_URL}/transactions/${jobId}`,
        {
          metadata: {
            activeJobAdminUploads: uploads,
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

  const activeJobAdminUploads = data?.metadata?.activeJobAdminUploads || [];

  const structuredAttachments = activeJobAdminUploads.map(
    (upload: { docName?: string; attachment: string }) => ({
      name: upload?.docName,
      url: upload?.attachment,
    })
  );

  const structuredSpAttachments = activeJobSpUploads.map(
    (upload: { docName: string; attachment: string }) => ({
      name: upload.docName,
      url: upload.attachment,
    })
  );

  const handleToggle = () => {
    setIsOpen(!isOpen);
  };
  // const handleClick = () => {
  //   router.push(routes.serviceProvider.fundi.activeJobs);
  // };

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
              {(category === 'professional' || category === 'fundi') && (
                <ProgressBarActive
                  quotationDetails={quotationDetails}
                  totalAmount={totalAmount}
                  category={category}
                  statusValue={statusValue}
                  isOpen={false}
                  handleToggle={handleToggle}
                />
              )}
              {category === 'contractor' && (
                <ContractorProgressBarActive
                  quotationDetails={quotationDetails}
                  totalAmount={totalAmount}
                  category={category}
                  statusValue={statusValue}
                  isOpen={false}
                  handleToggle={handleToggle}
                />
              )}
              {!pathname.includes('customer') && (
                <>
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
                </>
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
              <div className="flex  justify-center">
                <Link href={routes.admin.active}>
                  <Button className="mt-6">Back</Button>
                </Link>
              </div>
            </Tab.Panel>
            <Tab.Panel>
              <div className="mb-4">
                <ChunkedGrid
                  fundiDetails={fundiDetails}
                  requestDetails={requestDetails}
                  data={data}
                  dataChunkSize={8}
                  className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-2 xl:grid-cols-2"
                  attachementsDetails={requestDetails}
                  customerDetails={customerDetails}
                />
              </div>

              {/* Fundi Job Details */}
            </Tab.Panel>
          </Tab.Panels>
        </Tab>
      </FormProvider>
    </>
  );
}
