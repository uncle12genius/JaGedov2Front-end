'use client';

import { useSearchParams } from 'next/navigation';
import { useState } from 'react';
import { Badge, Button, Tab } from 'rizzui';
import ShopAppProgressBarActive from '.';
import axios, { SHOP_APP_URL } from '@/lib/axios';
import HardwareViewOrder from '@/app/shared/service-provider/view-quotation/hardware';
import toast from 'react-hot-toast';
import { metadata } from '@/app/layout';
import ActiveHardwareViewOrder from '@/app/shared/service-provider/view-quotation/hardware/active';

export default function ActiveOrder({
  order,
  searchParams,
}: {
  order: any;
  searchParams?: any;
}) {
  console.log('order:', order);
  const [isOpen, setIsOpen] = useState(false);

  const handleToggle = () => {
    setIsOpen(!isOpen);
  };
  const inTransit = async () => {
    if (order.orderId) {
      const res = await axios.patch(
        `${SHOP_APP_URL}/orders`,
        {
          orderId: order.orderId,
          shipmentStatus: 'transit',
          metadata: {
            ...order.metadata,
            shipmentTimestamp: new Date().toISOString(),
          }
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

  const markDelivered = async () => {
    if (order.orderId) {
      const res = await axios.patch(
        `${SHOP_APP_URL}/orders`,
        {
          orderId: order.orderId,
          shipmentStatus: 'delivered',
          metadata: {
            ...order.metadata,
            stage: 'complete',
            deliveryTimestamp: new Date().toISOString(),
          }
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

  return (
    <>
      <Tab>
        <Tab.List>
          <Tab.ListItem>Delivery Tracker</Tab.ListItem>
          <Tab.ListItem>Project Details</Tab.ListItem>
        </Tab.List>
        <Tab.Panels>
          <Tab.Panel>
            <div className="flex justify-between items-center mb-2">
              <h2>ORDER #{order.orderNumber}</h2>
              {
              order.status?.paymentStatus === "paid" ? (
                <Badge color="success" className='p-4'>PAYMENT COMPLETE</Badge>
              ) : (
                <Badge color="warning">PENDING</Badge>
              )
              }
            </div>
            {
              order.status.shipmentStatus === 'processing' ? (
                <>
                  <Button className="flex-end flex" onClick={inTransit}>
                    SHIP
                  </Button>
                </>
              ) : order.status.shipmentStatus === 'transit' ? (
                <>
                  <Button className="flex-end flex" onClick={markDelivered}>
                    CONFIRM DELIVERY
                  </Button>
                </>
              ) : (
                <>
                  <p>Order Delivered</p>
                </>
              )
            }
            <ShopAppProgressBarActive
              order={order}
              orderId={searchParams.id}
              category="hardware"
              isOpen={isOpen}
              handleToggle={handleToggle}
            />
            <ActiveHardwareViewOrder
              orderDetails={order}
              orderId={order.orderId}
            />
          </Tab.Panel>
          <Tab.Panel>
            <ActiveHardwareViewOrder
              orderDetails={order}
              orderId={order.orderId}
            />
          </Tab.Panel>
        </Tab.Panels>
      </Tab>
    </>
  );
}
