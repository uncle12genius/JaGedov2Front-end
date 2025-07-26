'use client';

import ChunkedGrid from '@/app/shared/custom-chunked-grid';
import UserDetailsCard from '@/app/shared/custom-user-details-card';
import {
  activeJobDetailsData,
  professionalActiveJobDetailsData,
  contractorActiveJobDetailsData,
} from '@/data/custom-job-details-data';
import { usePathname, useSearchParams } from 'next/navigation';
import CustomerChunkedGrid from '../../customer-chunked-grid';
import apiRequest from '@/lib/apiService';
// import { useState } from 'react';

export default function ActiveJobDetailsCard({
  fundiDetails,
  transactionDetails,
  customerRequest,
}: {
  transactionDetails: any;
  customerRequest: any;
  fundiDetails: any;
}) {
  const searchParams = useSearchParams();
  const pathname = usePathname();

  const jobId = searchParams.get('id');
  const professional = pathname.includes('professional');
  const contractor = pathname.includes('contractor');
  const userId = transactionDetails.ownerId;


  return (
    <>
      <div className="mb-4">{/* <UserDetailsCard /> */}</div>

      <div className="mb-4">
        {
          <ChunkedGrid
            dataChunkSize={8}
            className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-2 xl:grid-cols-2"
            data={customerRequest}
            attachementsDetails={transactionDetails}
            requestDetails={transactionDetails}
            customerDetails={undefined} fundiDetails={fundiDetails} />
        }
      </div>
    </>
  );
}
