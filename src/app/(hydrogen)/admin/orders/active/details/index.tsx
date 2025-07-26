'use client';

import { useParams, useRouter, useSearchParams } from 'next/navigation';
import {
  PiCheckCircle,
} from 'react-icons/pi';
import { Button, Modal } from 'rizzui';
import { useState } from 'react';
import Timeline from '@/app/shared/commons/timeline';
import toast from 'react-hot-toast';
import axios, { SHOP_APP_URL } from '@/lib/axios';

export default function AdminShopAppProgressBarActive({
  order,
  category,
  orderId,
  handleToggle,
  isOpen,
}: {
  order: any;
  category?: string;
  orderId?: string;
  handleToggle: () => void;
  isOpen: boolean;
}) {

  const [modalState, setModalState] = useState(false);
  const searchParams = useSearchParams();
  const router = useRouter();

  let timelineData: any = [];
  if (category === 'hardware') {
    const getTimelineData = () => {
      const timelineData = [
        {
          title: 'Shipped',
          text: '',
          hightlightedText: '',
          date: 'Shipped',
          time: '',
          icon: <PiCheckCircle className="h-6 w-6 text-blue" />,
          status: order.status.shipmentStatus === "transit" || order.status.shipmentStatus === "delivered" ? 'approved' : 'ongoing',
          customerApproved: true,
          adminApproved: true,
        },
      ];
      
      timelineData.push({
        title: 'Delivered',
        text: 'Delivered',
        hightlightedText: '',
        date: '',
        time: '',
        icon: <PiCheckCircle className="h-6 w-6 text-blue" />,
        status: order.status.shipmentStatus === "delivered" ? 'approved' : 'ongoing',
        customerApproved: false,
        adminApproved: false,
      });

      return timelineData;
    };

    timelineData = getTimelineData();
  }
  const markDelivered = async () => {
		if (orderId) {
			const res = await axios.patch(
				`${SHOP_APP_URL}/orders`,
				{
					orderId: orderId,
					shipmentStatus: 'delivered',
				},
				{
					headers: {
						Authorization: process.env.NEXT_PUBLIC_SECRET_AUTH_TOKEN,
					},
				}
			);

			const response = await res.data;
			if (response) {
				toast.success('Order marked as delivered');
				// window.location.href = '/hardware/orders';
				// router.push(routes.hardwares.orders);
			} else {
				toast.error('Failed to mark order as delivered');
			}
		} else {
			toast.error('Order ID is missing. Please try again.');
		}
	}

	const inTransit = async () => {
		if (orderId) {
			const res = await axios.patch(
				`${SHOP_APP_URL}/orders`,
				{
					orderId: orderId,
					shipmentStatus: 'transit',
				},
				{
					headers: {
						Authorization: process.env.NEXT_PUBLIC_SECRET_AUTH_TOKEN,
					},
				}
			);

			const response = await res.data;
			if (response) {
				toast.success('Order marked as delivered');
				// window.location.href = '/hardware/orders';
				// router.push(routes.hardwares.orders);
			} else {
				toast.error('Failed to mark order as delivered');
			}
		} else {
			toast.error('Order ID is missing. Please try again.');
		}
	}

  console.log(timelineData, 'timelineData');
  const jobId = searchParams.get('id');

  return (
    <>
      <div className="ml-14 lg:ml-20">
        <Modal isOpen={isOpen} onClose={handleToggle}>
          <div className="p-10">
            <p className="text-center text-lg font-semibold">
              Do you confirm Shipping of this order items?
            </p>

            <div className="mt-6 flex justify-center">
              <Button onClick={inTransit} className="w-32">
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
