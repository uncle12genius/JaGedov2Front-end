'use client';

import Image from 'next/image';
import { QRCodeSVG } from 'qrcode.react';
import { Badge, Title, Text, Button, Input } from 'rizzui';
// import Table from '@/app/shared/table';
import { siteConfig } from '@/config/site.config';
import ITable from './i-table';
import { useSearchParam } from 'react-use';
import { useSearchParams } from 'next/navigation';
import { useState } from 'react';
import { useSession } from 'next-auth/react';
import axios from 'axios';
import toast from 'react-hot-toast';
import { SHOP_APP_URL } from '@/lib/axios';

const columns = [
  {
    title: '#',
    dataIndex: 'key',
    key: 'key',
    width: 50,
  },
  {
    title: 'Item',
    dataIndex: 'name',
    key: 'name',
    width: 250,
    render: (name: any) => (
      <>
        <Title as="h6" className="mb-0.5 text-sm font-medium">
          {name}
        </Title>
        <Text
          as="p"
          className=" max-w-[250px] overflow-hidden truncate text-sm text-gray-500"
        >
          {name}
        </Text>
      </>
    ),
  },

  {
    title: 'Quantity',
    dataIndex: 'qty',
    key: 'qty',
    width: 200,
  },
  {
    title: 'Unit Price',
    dataIndex: 'price',
    key: 'price',
    width: 200,
    render: (value: string) => <Text className="font-medium">{value}</Text>,
  },
  {
    title: 'Total',
    dataIndex: 'finalPrice',
    key: 'finalPrice',
    width: 200,
    render: (value: string) => <Text className="font-medium">{value}</Text>,
  },
];

function InvoiceDetailsListTable({ items }: { items: any[] }) {
  return (
    <ITable
      data={items}
      columns={columns}
      variant="minimal"
      rowKey={(record) => record.key}
      scroll={{ x: 660 }}
      className="mb-11"
    />
  );
}


export default function InvoiceDetailsShopApp({
  order,
}: {
  order: any;
}) {
  console.log(order);
  const { data: session } = useSession();
  const items = order.items.map((item: any, index: number) => ({
    ...item,
    key: index + 1,
    finalPrice: Number.parseFloat(item.finalPrice).toFixed(2),
    price: Number.parseFloat(item.price).toFixed(2),
    priceInclTax: Number.parseFloat(item.priceInclTax).toFixed(2),
    finalPriceInclTax: Number.parseFloat(item.lineTotal).toFixed(2),
    lineTotal: Number.parseFloat(item.lineTotal).toFixed(2),
    lineTotalInclTax: Number.parseFloat(item.lineTotalInclTax).toFixed(2),

  }));

  const phone = session?.user?.metadata?.phone;
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [phoneNumber, setPhoneNumber] = useState(phone || '');
  const [isPhoneNumberValid, setIsPhoneNumberValid] = useState(true);
  const [paymentStatus, setPaymentStatus] = useState('Unpaid');
  const [paymentLoading, setPaymentLoading] = useState(false);
  const openModal = () => {
    setIsModalOpen(true);
  };

  const sp = order.metadata?.hardware ?? order.metadata?.professional ?? order.metadata?.contractor ?? order.metadata?.fundi ?? {};

  console.log(sp, 'sp');
  const spType = order.metadata?.contractor
    ? 'Contractor'
    : order.metadata?.professional
      ? 'Professional'
      : order.metadata?.hardware
        ? 'Hardware'
        : order.metadata?.fundi
          ? 'Fundi'
          : '';
  const feePercentage = spType === 'Contractor' ? 0.09 : spType === 'Professional' ? 0.30 : spType === 'Hardware' ? 0.09 : spType === 'Fundi' ? 0.09 : 0;
  console.log(feePercentage, 'feePercentage');
  const orderTotal = Number.parseFloat(order.grandTotal) + Number.parseFloat(sp.shippingFee ?? 0);
  const jagedoFee = Math.ceil(orderTotal * feePercentage);
  const totalAmount = orderTotal + jagedoFee;

  console.log(spType, 'spType');
  const closeModal = () => {
    setIsModalOpen(false);
  };

  // function handlePrint() {
  // 	window.print();
  // }

  const handlePhoneNumberChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const value = e.target.value;
    setPhoneNumber(value);
    setIsPhoneNumberValid(/^\d{10}$/.test(value)); // Validate that the phone number is 10 digits
  };

  const handlePayment = async () => {
    if (!isPhoneNumberValid) {
      toast.error('Please enter a valid 10-digit phone number.');
      return;
    }

    setPaymentLoading(true); // Set loading to true when payment starts

    try {
      const payload = {
        phoneNumber: `254${phoneNumber.slice(1)}`,
        // amount: total,
        amount: totalAmount,
        accountReference: order.orderNumber,
        bank: "kcb",
      };

      // Log the payload to inspect before sending
      console.log("Payload before sending:", payload);

      // Basic validation check
      if (!payload.phoneNumber || !/^\d{12}$/.test(payload.phoneNumber)) {
        toast.error("Invalid phone number format.");
        return;
      }
      if (!payload.amount || payload.amount <= 0) {
        toast.error("Amount must be greater than 0.");
        return;
      }
      if (!payload.accountReference) {
        toast.error("Account reference is missing.");
        return;
      }
      if (!payload.bank) {
        toast.error("Bank information is missing.");
        return;
      }

      const success = true;
      if (success) {
        toast.success('Payment Successful');
        if (order.orderId) {
          let res = await axios.patch(
            `${SHOP_APP_URL}/orders`,
            {
              orderId: order.orderId,
              orderNumber: order.orderNumber,
              status: 'paid',
              metadata: {
                ...order.metadata,
                stage: 'active',
                paymentStatus: 'paid',
              }
            },
            {
              headers: {
                Authorization: process.env.NEXT_PUBLIC_SECRET_AUTH_TOKEN,
              },
            }
          );

          const response = await res.data;

          if (response.success) {
            toast.success(<Text as="b">Transaction Completed Successfully</Text>);
            setPaymentStatus('Paid');
          }
        }
      }
    } catch (error) {
      console.log(error);
      toast.error('Payment Failed. Please try again.');
    } finally {
      setPaymentLoading(false);
      setIsModalOpen(false);
    }
  };


  return (
    <div className="w-full rounded-xl border border-muted p-5 text-sm sm:p-6 lg:p-8 2xl:p-10">
      <div className="mb-12 flex flex-col-reverse items-start justify-between md:mb-16 md:flex-row">
        <div>
          <div className="h-24 w-24">
            <Image
              src={siteConfig.logo}
              alt={siteConfig.title}
              className="dark:invert"
              priority
            />
          </div>
          <div className="-mt-6 mb-6">
            <h2> INV - #{order.orderNumber}</h2>
          </div>
        </div>
        <div className="mb-3 md:mb-0">
          <Badge
            variant="flat"
            color={order.status.paymentStatus === 'paid' ? 'success' : 'danger'}
            rounded="md"
            className="mb-1"
            size="lg"
          >
            {order.status.paymentStatus}
          </Badge>
        </div>
      </div>

      <div className="mb-12 grid gap-4 xs:grid-cols-2 sm:grid-cols-3 sm:grid-rows-1">
        <div className="">
          <Title as="h6" className="mb-3.5 font-semibold">
            From
          </Title>
          <Text className="mb-1.5 text-sm font-semibold uppercase">
            {sp.email}
          </Text>
          <Text className="mb-1.5">{sp.email}</Text>
          <Text className="mb-1.5">
            4140 Parker Rd. Allentown, <br /> New Mexico 31134
          </Text>
          <Text className="mb-4 sm:mb-6 md:mb-8">{sp.phone}</Text>
          {/* <div>
            <Text className="mb-2 text-sm font-semibold">Creation Date</Text>
            <Text>Mar 22, 2013</Text>
          </div> */}
        </div>

        <div className="mt-4 xs:mt-0">
          <Title as="h6" className="mb-3.5 font-semibold">
            Bill To
          </Title>
          <Text className="mb-1.5 text-sm font-semibold uppercase">
            {order.billingAddress.fullName}
          </Text>
          {/* <Text className="mb-1.5">Albert Flores</Text> */}
          <Text className="mb-1.5">
            {order.billingAddress.city} <br />
            {order.billingAddress.country}
          </Text>
          <Text className="mb-4 sm:mb-6 md:mb-8">{order.billingAddress.telephone}</Text>
          {/* <div>
            <Text className="mb-2 text-sm font-semibold">Due Date</Text>
            <Text>Mar 22, 2013</Text>
          </div> */}
        </div>

        <div className="mt-4 xs:mt-0">
          <Title as="h6" className="mb-3.5 font-semibold">
            Shipping To
          </Title>
          <Text className="mb-1.5 text-sm font-semibold uppercase">
            {order.shippingAddress.fullName}
          </Text>
          {/* <Text className="mb-1.5">Albert Flores</Text> */}
          <Text className="mb-1.5">
            {order.shippingAddress.city} <br />
            {order.shippingAddress.country}
          </Text>
          <Text className="mb-4 sm:mb-6 md:mb-8">{order.shippingAddress.telephone}</Text>
          {/* <div>
            <Text className="mb-2 text-sm font-semibold">Due Date</Text>
            <Text>Mar 22, 2013</Text>
          </div> */}
        </div>

        {/* <div className="mt-4 flex sm:mt-6 md:mt-0 md:justify-end">
          <QRCodeSVG
            value="https://reactjs.org/"
            className="h-28 w-28 lg:h-32 lg:w-32"
          />
        </div> */}
      </div>

      <InvoiceDetailsListTable items={items} />

      <div className="flex flex-col-reverse items-start justify-between border-t border-muted pb-4 pt-8 xs:flex-row">
        <div className="mt-6 max-w-md pe-4 xs:mt-0">
          <Title
            as="h6"
            className="mb-1 text-xs font-semibold uppercase xs:mb-2 xs:text-sm"
          >
            Notes
          </Title>
          <Text className="leading-[1.7]">
            We appreciate your business. Should you need us to add VAT or extra
            notes let us know!
          </Text>
        </div>
        <div className=" w-full max-w-sm">
          <Text className="flex items-center justify-between border-b border-muted pb-3.5 lg:pb-5">
            Subtotal:{' '}
            <Text as="span" className="font-semibold">
              {Number.parseFloat(order.grandTotal).toFixed(2) ?? 0}
            </Text>
          </Text>
          {
            spType !== 'Professional' && (
              <Text className="flex items-center justify-between border-b border-muted py-3.5 lg:py-5">
                Shipping:{' '}
                <Text as="span" className="font-semibold">
                  {Number.parseFloat(sp.shippingFee).toFixed(2) ?? 0}
                </Text>
              </Text>
            )
          }
          <Text className="flex items-center justify-between border-b border-muted py-3.5 lg:py-5">
            Jagedo Fee:{' '}
            <Text as="span" className="font-semibold">
              {jagedoFee.toFixed(2) ?? 0}
            </Text>
          </Text>
          {/* <Text className="flex items-center justify-between border-b border-muted py-3.5 lg:py-5">
            Discount:{' '}
            <Text as="span" className="font-semibold">
              $250
            </Text>
          </Text> */}
          {/* <Text className="flex items-center justify-between border-b border-muted py-3.5 lg:py-5">
            Taxes:
            <Text as="span" className="font-semibold">
              15%
            </Text>
          </Text> */}
          <Text className="flex items-center justify-between pt-4 text-base font-semibold text-gray-900 lg:pt-5">
            Total: <Text as="span">{totalAmount.toFixed(2) ?? 0}</Text>
          </Text>
        </div>
      </div>

      <div>
        <div>
          {
            order.status.paymentStatus !== 'paid' && (
              <Button onClick={openModal} className="mt-4 bg-blue-500 text-white px-4 py-2 rounded">
                Pay
              </Button>
            )
          }
        </div>
        {isModalOpen && (
          <div className="fixed inset-0 flex items-center justify-center bg-black bg-opacity-50">
            <div className="bg-white p-4 rounded shadow-lg">
              <div className="mt-4">
                {
                  order.status?.paymentStatus !== 'paid' ? (
                    <div className="mt-4 flex flex-col justify-center xs:flex-row xs:items-center xs:gap-2">
                      <div className="mb-1 xs:mb-0">
                        <Input
                          type="text"
                          placeholder="Phone Number"
                          value={phoneNumber}
                          onChange={handlePhoneNumberChange}
                          className={`border ${!isPhoneNumberValid ? 'border-red-500' : ''}`}
                        />
                      </div>

                      <Button
                        className="w-full xs:w-auto"
                        onClick={handlePayment}
                        disabled={paymentLoading || !phoneNumber} // Disable button when payment is loading or phone number is empty
                      >
                        {paymentLoading ? (
                          <span className="flex items-center">
                            <svg
                              className="mr-3 h-8 w-8 animate-spin text-blue-500"
                              xmlns="http://www.w3.org/2000/svg"
                              viewBox="0 0 24 24"
                              fill="none"
                              stroke="currentColor"
                            >
                              <circle
                                cx="12"
                                cy="12"
                                r="10"
                                stroke="currentColor"
                                strokeWidth="4"
                                strokeLinecap="round"
                                className="text-blue-500"
                                fill="none"
                              />
                              <circle
                                cx="12"
                                cy="12"
                                r="10"
                                stroke="currentColor"
                                strokeWidth="4"
                                strokeLinecap="round"
                                strokeDasharray="63"
                                strokeDashoffset="50"
                                className="text-gray-200"
                                fill="none"
                                transform="rotate(-90 12 12)"
                              />
                            </svg>
                            <span>Processing...</span>
                          </span>
                        ) : (
                          'Pay'
                        )}
                      </Button>
                    </div>
                  ) : (
                    <div className="mt-4 flex flex-col justify-center xs:flex-row xs:items-center xs:gap-2">

                    </div>
                  )
                }
              </div>
              <Button onClick={closeModal} className="mt-4 bg-red-500 text-white px-4 py-2 rounded">
                Close
              </Button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
