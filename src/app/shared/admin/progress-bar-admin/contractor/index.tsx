'use client';

import { useParams, useRouter, useSearchParams } from 'next/navigation';
import {
  PiCheckCircle,
  PiCloudArrowUp,
  PiCopySimple,
  PiMoped,
} from 'react-icons/pi';
import { Button, Modal } from 'rizzui';
import Link from 'next/link';
import { routes } from '@/config/routes';
import { useState } from 'react';
import axios from 'axios';
import { BASE_URL } from '@/lib/axios';
import Timeline from '@/app/shared/commons/timeline';
import toast from 'react-hot-toast';

export default function ContractorProgressBarActive({
  className,
  handleToggle,
  isOpen,
  category,
  totalAmount,
  statusValue,
  quotationDetails,
}: {
  isOpen: boolean;
  handleToggle: () => void;
  totalAmount: number;
  category?: string;
  className?: string;
  statusValue: string;
  quotationDetails: any;
}) {
  const totalSum = quotationDetails?.metadata?.milestonesTable?.reduce(
    (acc: number, curr: any) => {
      return acc + curr.amount;
    },
    0
  );
  const [modalState, setModalState] = useState(false);
  const searchParams = useSearchParams();
  const router = useRouter();

  let timelineData: any = [];
  if (category === 'contractor') {
    const getTimelineData = (amount: number) => {
      // Determine the number of milestones based on the amount
      let milestones = quotationDetails.metadata.milestonesTable?.length;

      // Start with the initial data
      const timelineData = [
        {
          title: 'Start',
          text: '',
          hightlightedText: '',
          date: 'Job Start',
          time: '',
          icon: <PiCheckCircle className="h-6 w-6 text-blue" />,
          status: 'approved',
          customerApproved: true,
          adminApproved: true,
        },
      ];

      // Dynamically add the milestones
      for (
        let i = 1;
        i <= quotationDetails.metadata.milestonesTable?.length;
        i++
      ) {
        timelineData.push({
          title: `Milestone ${quotationDetails.metadata.milestonesTable[i - 1].milestone}`,
          text: '',
          hightlightedText: '',
          date: `Ksh ${quotationDetails.metadata.milestonesTable[i - 1]?.amount}`,
          time: ``,
          icon: <PiCheckCircle className="h-6 w-6 text-blue" />,
          status:
            quotationDetails.metadata.milestonesTable[i - 1].status ||
            'ongoing',
          customerApproved: false,
          adminApproved: false,
        });
      }

      // Add the stop point
      timelineData.push({
        title: 'Stop',
        text: 'Job End',
        hightlightedText: '',
        date: '',
        time: '',
        icon: <PiCheckCircle className="h-6 w-6 text-blue" />,
        status: quotationDetails.metadata.milestonesTable.length === quotationDetails.metadata.completeMilestones?.length ? 'approved' : 'ongoing',
        customerApproved: false,
        adminApproved: false,
      });

      return timelineData;
    };

    timelineData = getTimelineData(totalAmount);
  } else if (category === "professional") {
    
    const getTimelineData = (amount: number) => {
      // Determine the number of milestones based on the amount
      let milestones = quotationDetails.metadata.fourthTable?.length;
      // Start with the initial data
      const timelineData = [
        {
          title: 'Start',
          text: '',
          hightlightedText: '',
          date: 'Job Start',
          time: '',
          icon: <PiCheckCircle className="h-6 w-6 text-blue" />,
          status: 'approved',
          customerApproved: true,
          adminApproved: true,
        },
      ];

      // Dynamically add the milestones
      for (
        let i = 1;
        i <= quotationDetails.metadata.fourthTable?.length;
        i++
      ) {
        timelineData.push({
          title: `Milestone ${quotationDetails.metadata.fourthTable[i - 1].milestone}`,
          text: '',
          hightlightedText: '',
          date: `Ksh ${quotationDetails.metadata.fourthTable[i - 1]?.amount}`,
          time: ``,
          icon: <PiCheckCircle className="h-6 w-6 text-blue" />,
          status:
            quotationDetails.metadata.fourthTable[i - 1].status ||
            'ongoing',
          customerApproved: false,
          adminApproved: false,
        });
      }

      // Add the stop point
      timelineData.push({
        title: 'Stop',
        text: 'Job End',
        hightlightedText: '',
        date: '',
        time: '',
        icon: <PiCheckCircle className="h-6 w-6 text-blue" />,
        status: quotationDetails.metadata.fourthTable?.length === quotationDetails.metadata.completeMilestones?.length ? 'approved' : 'ongoing',
        customerApproved: false,
        adminApproved: false,
      });

      return timelineData;
    };

    timelineData = getTimelineData(totalAmount);
  } else if (category === 'fundi') {
    timelineData = [
      {
        title: 'Start',
        text: '',
        hightlightedText: '',
        date: 'April 15, 2024',
        time: '05:31 am',
        icon: <PiCheckCircle className="h-6 w-6 text-blue" />,
        status: 'ongoing',
      },
      {
        title: 'Stop',
        text: '',
        hightlightedText:
          statusValue === 'approved' ||
          statusValue === 'reviewed' ||
          statusValue === 'partially reviewed'
            ? 'Approved'
            : statusValue === 'active'
              ? 'Ongoing'
              : 'Waiting Approval',
        date: 'April 16, 2024',
        time: '05:31 am',
        icon: (
          <PiCheckCircle
            className={`h-6 w-6 ${
              statusValue === 'approved' || statusValue === 'reviewed'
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
  }

  const jobId = searchParams.get('id');

  const completeMilestone = async () => {
    const updateData = {};

    const milestoneNumber = quotationDetails?.metadata?.completeMilestones
      ? quotationDetails?.metadata?.completeMilestones?.length
      : 0;

    if (milestoneNumber > 0) {
      if (quotationDetails?.metadata?.milestonesTable[milestoneNumber - 1].status == "pending approval") {
        toast.error('Please wait for the previous milestone to be approved');
        return;
      }
    }

    const now = new Date();
    const complete = {
      title: quotationDetails.metadata.milestonesTable[milestoneNumber].title,
      text: 'Milestone completed',
      hightlightedText:
        'Milestone ' +
        quotationDetails.metadata.milestonesTable[milestoneNumber].milestone,
      date:
        now.getFullYear() + '-' + (now.getMonth() + 1) + '-' + now.getDate(),
      time: now.getHours() + ':' + now.getMinutes(),
      status: 'pending',
      professionalApproved: true,
      customerApproved: false,
      adminApproved: false,
    };
    const quotationRes = await axios.patch(
      `${BASE_URL}/messages/${quotationDetails.id}`,
      {
        metadata: {
          ...quotationDetails.metadata,
          completeMilestones: [
            ...(quotationDetails?.metadata?.completeMilestones || []),
            complete,
          ],
          milestonesTable: quotationDetails.metadata.milestonesTable.map(
            (item: any, index: any) =>
              index === milestoneNumber
                ? { ...item, status: 'pending approval' }
                : item
          ),
        },
      },
      {
        headers: {
          Authorization: process.env.NEXT_PUBLIC_SECRET_AUTH_TOKEN,
        },
      }
    );
    router.refresh();
    handleToggle();
  };

  return (
    <>
      <div className="ml-14 lg:ml-20">
        <Modal isOpen={isOpen} onClose={handleToggle}>
          <div className="p-10">
            <p className="text-center text-lg font-semibold">
              Do you confirm completion of this job?
            </p>

            <div className="mt-6 flex justify-center">
              <Button onClick={completeMilestone} className="w-32">
                Yes
              </Button>
              <Button
                variant="outline"
                onClick={handleToggle}
                className="ml-4 w-32"
              >
                No
              </Button>
            </div>
          </div>
        </Modal>

        <div className="-ml-20 mb-4 mt-12 flex flex-col rounded-lg sm:rounded-sm lg:rounded-xl xl:rounded-2xl ">
          <div className="w-full max-w-screen-lg">
            <Timeline data={timelineData} order="desc" />
          </div>
        </div>
      </div>
    </>
  );
}
