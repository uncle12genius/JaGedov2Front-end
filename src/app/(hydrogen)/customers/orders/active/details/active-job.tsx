'use client';

import { useState } from 'react';
import { Button, Tab } from 'rizzui';
import ShopAppProgressBarActive from '.';
import axios, { SHOP_APP_URL } from '@/lib/axios';
import toast from 'react-hot-toast';
import AdminViewActiveOrder from '@/app/shared/service-provider/view-quotation/hardware/admin/active';
import CustomerViewOrder from '@/app/shared/service-provider/view-quotation/hardware/customer';
import AdminViewOrder from '@/app/shared/service-provider/view-quotation/hardware/admin';
import InvoiceDetails from '@/app/shared/invoice/invoice-details';
import ShopAppInvoiceDetailsPage from '@/app/shared/hardware/invoice/page';
import InvoiceDetailsShopApp from '@/app/shared/hardware/invoice/invoice-details';
import { useRouter } from 'next/router';
import { routes } from '@/config/routes';

export default function CustomerActiveOrder({
  order,
  searchParams,
}: {
  order: any;
  searchParams?: any;
}) {
  console.log('order:', order);
  const [isOpen, setIsOpen] = useState(false);
  const router = useRouter();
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
            customerConfirmation: true,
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
        router.push(routes.hardwares.orders);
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
          <Tab.ListItem>DELIVERY TRACKER</Tab.ListItem>
          <Tab.ListItem>CART DETAILS</Tab.ListItem>
        </Tab.List>
        <Tab.Panels>
          <Tab.Panel>
            {
               order.status.shipmentStatus === 'delivered' && order.status.paymentStatus === "paid" ? (
                <>
                  <Button className="flex-end flex" onClick={markDelivered}>
                    CONFIRM DELIVERED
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
              orderId={order.orderId}
              category="hardware"
              isOpen={isOpen}
              handleToggle={handleToggle}
            />
            <InvoiceDetailsShopApp order={order} />
          </Tab.Panel>
          <Tab.Panel>
            <InvoiceDetailsShopApp order={order} />
          </Tab.Panel>
        </Tab.Panels>
      </Tab>
    </>
  );
}
