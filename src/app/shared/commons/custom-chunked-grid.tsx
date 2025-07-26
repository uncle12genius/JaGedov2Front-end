'use client';

import React from 'react';
import cn from '@/utils/class-names';
import {
  PiAcorn,
  PiAtDuotone,
  PiDownloadSimple,
  PiHammer,
  PiHammerBold,
  PiWrench,
  PiWrenchBold,
} from 'react-icons/pi';
import { Title, Text } from 'rizzui';
import { useRouter, useSearchParams } from 'next/navigation';
import ViewAttachments from '../service-provider/details/request-details/view-attachments';

import { routes } from '@/config/routes';

export interface Item {
  'Request Type': string;
  'Request Date': string;
  'Request Number'?: string;
  'Job Description'?: string;
  County: string;
  'Sub-County': string;
  'Estate/Village'?: string;
  Status?: string;
  Category: string;
  Profession?: string;
  Skill?: string;
  Contractor?: string;
  'Managed By'?: string;
  Uploads: any;
  AdminUploads: any;
  'Sub-Category'?: string;
  'Deadline for availability'?: string;
  'Invoice Number'?: string;
  'Payment Status': string;
  Rate?: string;
  'Start Date': string;
  'End Date': string;
  'Download Invoice'?: any;

  Attachments?: string[];
}

interface Props {
  data: any;
  requestDetails: Item;
  className?: string;
  dataChunkSize: number;
}

const ChunkedGrid: React.FC<Props> = ({
  data,
  className,
  dataChunkSize,
  requestDetails,
}) => {
  const searchParams = useSearchParams();

  const jobId = searchParams.get('id');

  const {
    Attachments,
    Uploads,
    AdminUploads, // Destructure it to remove
    ...restData
  } = requestDetails;
  const uploadsData = requestDetails.Uploads;

  const jobDescription = data.metadata.description;

  const uploads = uploadsData.map(
    (upload: { docName: string; attachment: string }) => ({
      name: upload.docName, // Use upload.attachment
      url: upload.attachment, // Use upload.attachment for the URL
    })
  );

  const projectDetails = {
    ...restData,
    Download_Invoice: <PiDownloadSimple />,
  };
  // Convert the data object to an array of key-value pairs
  const dataArray = Object.entries(projectDetails);

  const router = useRouter();
  // Helper function to chunk the data into subarrays of a specified size
  const chunkArray = (array: [string, string][], chunkSize: number) => {
    const result = [];
    for (let i = 0; i < array.length; i += chunkSize) {
      result.push(array.slice(i, i + chunkSize));
    }
    return result;
  };

  // Chunk data into subarrays of 4
  const chunkedData = chunkArray(dataArray, dataChunkSize);

  const handleInvoiceRedirect = () => {
    router.push(`${routes.admin.downloadInvoice}?id=${jobId}`);
  };

  return (
    <div className="rounded-lg border border-gray-300 bg-gray-0 p-5 dark:bg-gray-50 sm:rounded-sm lg:rounded-xl lg:p-7 xl:rounded-2xl">
      <div className="pb-4 font-semibold text-gray-900 sm:text-lg">
        Project Details
      </div>

      <div className="mb-6 rounded-lg border border-gray-300 bg-gray-0 p-4 py-8 shadow-md">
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
              <div key={itemIndex} className="flex items-center">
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
                    ) : key === 'Description' ? (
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

      <ViewAttachments attachments={uploads} />
    </div>
  );
};

export default ChunkedGrid;
