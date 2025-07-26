'use client';

import { routes } from '@/config/routes';
import Link from 'next/link';
import { Button, Checkbox, Loader, Textarea } from 'rizzui';
import { requestDetailsData } from '@/data/custom-job-details-data';
import ChunkedGrid from '../../custom-chunked-grid';
import { usePathname, useRouter, useSearchParams } from 'next/navigation';
import axios from 'axios';
import { BASE_URL } from '@/lib/axios';
import { useSession } from 'next-auth/react';
import { useState } from 'react';
import toast from 'react-hot-toast';
import WidgetCard3 from '@/components/cards/widget-card3';
import CustomerDetailsCard from '../../admin/dashboard/customer-details';

export default function ConfirmAvailability({
  requestDetails,
  customerDetails,
}: {
  requestDetails?: any;
  customerDetails: any;
}) {
  const searchParams = useSearchParams();
  const pathname = usePathname();
  const [assets, setAssets] = useState([]);
  const [isLoading, setIsLoading] = useState(false);
  const [isChecked, setIsChecked] = useState(false); // State for checkbox
  const { data: session } = useSession();

  // const emergency = pathname.includes('emergency');
  const router = useRouter();
  const notes = requestDetails.metadata.adminNotes;
  const requestId = searchParams.get('id');
  const assetId = session?.user.metadata.assetId;
  const userEmail = session?.user.metadata.email;
  const userId = session?.user.userId;
  const userPhone = session?.user.metadata.phone;
  const serviceProviderName = `${session?.user.firstname} ${session?.user.lastname}`;

  const request = {
    Category: 'Fundi',
    'Sub-Category': requestDetails.metadata.skill,
    'Request Type': requestDetails.metadata.packageType,
    County: requestDetails.metadata.county,
    'Sub-County': requestDetails.metadata.subCounty,
    'Estate/Village': requestDetails.metadata.village,
    'Request Date': requestDetails?.startDate
      ? new Date(requestDetails?.startDate).toLocaleString('en-US', {
        month: 'long',
        day: 'numeric',
        year: 'numeric',
        hour: 'numeric',
        minute: '2-digit',
        hour12: true,
      })
      : 'N/A',
    Status: requestDetails.status,
    'Start Date': requestDetails?.startDate
      ? new Date(requestDetails?.startDate).toLocaleString('en-US', {
        month: 'long',
        day: 'numeric',
        year: 'numeric',
        hour: 'numeric',
        minute: '2-digit',
        hour12: true,
      })
      : 'N/A',
    'End Date': requestDetails?.endDate
      ? new Date(requestDetails?.endDate).toLocaleString('en-US', {
        month: 'long',
        day: 'numeric',
        year: 'numeric',
        hour: 'numeric',
        minute: '2-digit',
        hour12: true,
      })
      : 'N/A',
    'Invoice Number': requestDetails.id,
    'Payment Status': requestDetails.metadata?.paymentStatus,
    Amount: requestDetails.metadata.amount,
    Uploads: requestDetails.metadata.uploads,
    AdminUploads: requestDetails.metadata.adminUploads,
  };

  const assignedFundis = [requestDetails.metadata.bookingRequests];

  const otherfundis = assignedFundis[0].filter((id: string) => id !== assetId);

  const handleSubmit = async () => {
    setIsLoading(true);
    try {
      const transBefore = await axios.get(
        `${BASE_URL}/transactions/${requestId}`,
        {
          headers: {
            Authorization: process.env.NEXT_PUBLIC_SECRET_AUTH_TOKEN,
          },
        }
      );

      if (transBefore.data && transBefore.data?.status === 'active') {
        toast.error('This Job is already taken!');
        return;
      }

      await axios.patch(
        `${BASE_URL}/transactions/${requestId}`,
        {
          assetId: assetId,
          status: 'active',
          metadata: {
            serviceProviderName,
            bookingRequests: assetId,
            serviceProviderPhones: userPhone,
            serviceProviderEmails: userEmail,
            serviceProviderIds: userId,
          },
        },
        {
          headers: {
            Authorization: process.env.NEXT_PUBLIC_SECRET_AUTH_TOKEN,
          },
        }
      );

      //unlink this transaction from the other fundis who have lost the job
      const removeAssetIdFromBookingRequests = async (requestid: any) => {
        const patchRequests = otherfundis.map(async (assetId: any) => {
          // Fetch the current metadata
          const { data } = await axios.get(`${BASE_URL}/assets/${assetId}`, {
            headers: {
              Authorization: process.env.NEXT_PUBLIC_SECRET_AUTH_TOKEN,
            },
          });

          // Filter out the item matching requestid
          const updatedBookingRequests = data.metadata.bookingRequests.filter(
            (id: string) => id !== requestid
          );

          // Update the metadata with the filtered array
          const res = await axios.patch(
            `${BASE_URL}/assets/${assetId}`,
            {
              metadata: {
                bookingRequests: updatedBookingRequests,
              },
            },
            {
              headers: {
                Authorization: process.env.NEXT_PUBLIC_SECRET_AUTH_TOKEN,
              },
            }
          );

          return res.data;
        });

        const responses = await Promise.all(patchRequests);

        return responses;
      };

      await removeAssetIdFromBookingRequests(requestId);

      toast.success('Job accepted successfully!');

      // Ensure the router.push happens after everything is done
      router.push(routes.serviceProvider.fundi.activeJobs);
    } catch (error) {
      console.error('Error:', error);
      alert(
        'An error occurred while processing the request. Please try again.'
      );
    } finally {
      setIsLoading(false); // Only set isLoading to false at the end
    }
  };

  return (
    <>
      <div className="my-4">
        <ChunkedGrid
          attachementsDetails={request}
          data={requestDetails}
          dataChunkSize={8}
          requestDetails={request}
          customerDetails={customerDetails}
          fundiDetails={undefined}
        />
      </div>

      <WidgetCard3
        title="NOTES"
        rounded="lg"
        className="mt-4"
        action={
          <Textarea
            size="sm"
            className="ml-12 flex-grow self-center text-lg"
            value={notes}
            readOnly
          />
        }
      />

      <div className="flex justify-center pt-5">
        <p className="mr-4 text-center font-bold">
          Confirm your availability for this job.
        </p>
        <Checkbox
          className="[&>label.items-center]:items-start [&>label>div.leading-none]:mt-0.5 [&>label>div.leading-none]:sm:mt-0 [&>label>span]:font-medium"
          checked={isChecked}
          onChange={() => setIsChecked(!isChecked)} // Toggle checkbox state
        />
      </div>

      <div className="flex justify-center space-x-4 pt-5">
        {isLoading ? (
          <Loader className="h-8 w-8 animate-spin text-primary" />
        ) : (
          <>
            <Button
              isLoading={isLoading}
              onClick={handleSubmit}
              className="w-32"
              disabled={!isChecked}
            >
              {/* Disable button if checkbox is not checked */}
              Accept Job
            </Button>

            <Link href={routes.serviceProvider.fundi.requisitions}>
              <Button variant="outline" className="w-32">
                Back
              </Button>
            </Link>
          </>
        )}
      </div>
    </>
  );
}
