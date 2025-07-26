'use client';

import React from 'react';
import cn from '@/utils/class-names';
import { PiDownloadSimple } from 'react-icons/pi';
import { Title, Text } from 'rizzui';
import { usePathname, useRouter, useSearchParams } from 'next/navigation';
import ViewAttachments from '../service-provider/details/request-details/view-attachments';
import { Item } from '../commons/custom-chunked-grid';
import { routes } from '@/config/routes';
import ViewAdminAttachments from '@/app/(hydrogen)/admin/requisitions/requisition-details/view-admin-attachments';
import CustomerDetailsCard from '../admin/dashboard/customer-details';
import { useSession } from 'next-auth/react';
import FundiDetailsCard from '../admin/jobs/fundi-details';

// interface Item {
//   [key: string]: string;
// }c

// [key: string]: string | string[];

interface Props {
  data: any;
  attachementsDetails: Item;
  className?: string;
  dataChunkSize: number;
  requestDetails: any;
  customerDetails: any;
  fundiDetails: any;
}

const ChunkedGrid: React.FC<Props> = ({
  data,
  fundiDetails,
  requestDetails,
  customerDetails,
  className,
  dataChunkSize,
  attachementsDetails,
}) => {
  // const pathname = usePathname()
  // const requestDetailsPage = pathname.includes('requisitions')

  const { data: session } = useSession();

  const userRole = session?.user.metadata.role;

  const uploadsData = attachementsDetails?.Uploads || [];
  const adminUploads = data?.metadata?.adminUploads || [];
  const jobStatus = data.status;

  const structuredAttachments = uploadsData.map(
    (upload: { docName?: string; attachment: string }) => ({
      name: upload?.docName, // Use upload.attachment
      url: upload?.attachment, // Use upload.attachment for the URL
    })
  );

  const structuredAdminAttachments = adminUploads.map(
    (upload: { docName: string; attachment: string }) => ({
      name: upload.docName, // Use upload.attachment
      url: upload.attachment, // Use upload.attachment for the URL
    })
  );

  const pathname = usePathname();
  const searchParams = useSearchParams();

  const jobId = searchParams.get('id');


 
  const jobDescription = data?.metadata?.description;
  // Helper function to chunk the data into subarrays of a specified size

  const projectDetails = {
    ...attachementsDetails,
    // Download_Invoice: <PiDownloadSimple />,
  };
  const filteredData = Object.entries(projectDetails).filter(
    ([key]) =>
      key !== 'AdminUploads' &&
      key !== 'Uploads' &&
      key !== 'Managed By' &&
      key !== 'Amount'
  );

  const chunkArray = (
    array: [string, string | string[]][],
    chunkSize: number
  ) => {
    const result = [];
    for (let i = 0; i < array.length; i += chunkSize) {
      result.push(array.slice(i, i + chunkSize));
    }
    return result;
  };
  const router = useRouter();
  // Chunk data into subarrays of 4
  const chunkedData = chunkArray(filteredData, dataChunkSize);
  const handleInvoiceRedirect = () => {
    if (pathname.startsWith('/service-provider')) {
      if (pathname.includes('fundi')) {
        router.push(
          `${routes.serviceProvider.fundi.downloadInvoice}?id=${jobId}`
        );
      }
      if (pathname.includes('contractor')) {
        router.push(
          `${routes.serviceProvider.contractor.downloadInvoice}?id=${jobId}`
        );
      }
      if (pathname.includes('professional')) {
        router.push(
          `${routes.serviceProvider.professional.downloadInvoice}?id=${jobId}`
        );
      }
    }
    if (pathname.startsWith('/customers')) {
      router.push(`${routes.customers.downloadInvoice}?id=${jobId}`);
    } else if (pathname.startsWith('/admin')) {
      router.push(`${routes.admin.downloadInvoice}?id=${jobId}`);
    }
  };

  return (
    <div className="rounded-lg border-none border-gray-300 bg-gray-0 p-2 dark:bg-gray-50 sm:rounded-sm lg:rounded-xl lg:p-2 xl:rounded-2xl">
      {((userRole !== 'customer' &&
        (jobStatus === 'reviewed' || jobStatus === 'active')) ||
        jobStatus === 'approved') && (
        <CustomerDetailsCard
          customerDetails={customerDetails}
          className="mb-4 mt-2"
        />
      )}

       
        {((userRole === 'admin' && jobStatus ==='active') && (
          <FundiDetailsCard fundiDetails={fundiDetails} className="mb-4 mt-2" />
        ))}

      <div className="mb-4 rounded-lg border border-gray-300 bg-gray-0 p-4 py-4 shadow-md">
        <Title as="h4" className="mb-4 text-sm font-semibold text-gray-900">
          Job Description
        </Title>
        <div className="text-gray-500">{jobDescription}</div>
      </div>

      <div
        className={cn(
          !className &&
            'grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-2 xl:grid-cols-2',
          className
        )}
      >
        {chunkedData.map((chunk, columnIndex) => (
          <ul
            key={columnIndex}
            className="grid max-w-full grid-cols-2 justify-between gap-6 gap-x-4 rounded-lg border border-gray-300 bg-gray-0 p-4 py-8 shadow-md"
          >
            {chunk.map(([key, value], itemIndex) => (
              // <li key={itemIndex} className="flex items-start justify-between mb-4 last:mb-0">
              // <span className="font-semibold text-gray-900 mr-2">{key}:</span>
              // <span className="text-end">{value}</span>
              // </li>
              <div key={itemIndex} className="flex items-start">
                {/* <div
                    className={cn(
                      'flex h-10 w-10 flex-shrink-0 items-center justify-center rounded',
                      'bg-gray-100'
                      // item.fill,
                      // item.color
                    )}
                  >
                    <PiHammerBold className="w-4 h-4" />
                  </div> */}
                <div className="flex w-[calc(100%-44px)] items-center justify-between gap-2 ps-3.5">
                  <div className="">
                    <Title
                      as="h4"
                      className="mb-1 whitespace-nowrap text-sm font-semibold"
                    >
                      {key}
                    </Title>
                    {key === 'Download_Invoice' ? (
                      <button
                        onClick={handleInvoiceRedirect}
                        className="text-blue-500 hover:underline"
                      >
                        {value}
                      </button>
                    ) :
                    key === 'Invoice Number' ? (
                      <button
                        onClick={handleInvoiceRedirect}
                        className="text-blue-500 hover:underline"
                      >
                        {value}
                      </button>
                    )
                    
                    : key === 'Description' ? (
                      <div
                        className="max-h-40 w-full overflow-y-auto rounded border border-gray-200 p-2 text-gray-500"
                        style={{ whiteSpace: 'pre-wrap' }} // Preserves line breaks
                      >
                        {Array.isArray(value) ? value.join(' ') : value}
                      </div>
                    ) : key === 'Uploads' ? (
                      <div className="flex flex-wrap gap-6 text-gray-500">
                        {(value as unknown as string[]).map(
                          (imgSrc, imgIndex) => (
                            <a key={imgIndex} href={imgSrc} download>
                              <PiDownloadSimple className="h-5 w-5 text-blue-500" />
                            </a>
                          )
                        )}
                      </div>
                    ) : (
                      <div className="text-gray-500">{value}</div>
                    )}
                    {/* <div className="text-gray-500">
                        {value}
                      </div> */}
                  </div>
                  {/* <div
                      as="span"
                      className="font-lexend text-gray-900 dark:text-gray-700"
                    >
                      {item.price}
                    </div> */}
                </div>
              </div>
            ))}
          </ul>
        ))}
      </div>

      <ViewAttachments attachments={structuredAttachments} />

      {adminUploads && (
        <ViewAdminAttachments attachments={structuredAdminAttachments} />
      )}

      {/* <JobDescriptionChunked
        className="mt-4"
        data={Note[0]}
        dataChunkSize={1}
        // className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4"
      /> */}
    </div>
  );
};

export default ChunkedGrid;
