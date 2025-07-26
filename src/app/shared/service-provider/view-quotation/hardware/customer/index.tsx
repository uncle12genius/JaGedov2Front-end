'use client';
import Table from 'rc-table';
import React, { useRef, useState } from 'react';
import { Badge, Button, Input, Text, Title } from "rizzui";
import Image from 'next/image';
import toast from 'react-hot-toast';
import axios from 'axios';
import html2pdf from 'html2pdf.js';
import { SHOP_APP_URL } from '@/lib/axios';
import { useReactToPrint } from 'react-to-print';
import { useSession } from 'next-auth/react';
import { routes } from '@/config/routes';
import { useRouter } from 'next/navigation';

export default function CustomerViewOrder({ orderDetails, orderId }: { orderDetails: any; orderId: string }) {


  const { data: session } = useSession();

  const phone = session?.user?.metadata?.phone;


  const componentRef = useRef<HTMLDivElement>(null);
  const [loading, setLoading] = useState(false);
  const [paymentLoading, setPaymentLoading] = useState(false);
  const [paymentStatus, setPaymentStatus] = useState('Unpaid');
  const [phoneNumber, setPhoneNumber] = useState(phone || '');
  const [isPhoneNumberValid, setIsPhoneNumberValid] = useState(true);
  const router = useRouter();
  const [isModalOpen, setIsModalOpen] = useState(false);


  // Function to handle printing
  const handlePrint = useReactToPrint({
    content: () => componentRef.current,
  });

  console.log(orderDetails);
  const order = orderDetails;



  const sp = order.metadata?.fundi ?? order.metadata?.hardware ?? order.metadata?.professional ?? order.metadata?.contractor ?? {};
  const spType = order.metadata?.fundi ? 'fundi' : order.metadata?.hardware ? 'hardware' : order.metadata?.professional ? 'professional' : order.metadata?.contractor ? 'contractor' : 'NA';

  console.log(sp, spType);

  // const total = Number.parseFloat(order.grandTotal) + (order.metadata?.serviceProviders[order.metadata.selectedServiceProvider]?.serviceProvider?.shippingFee ?? 0);
  const total = Number.parseFloat(order.grandTotal) + (sp.shippingFee ?? 0);

  if (!order) {
    return <div>No order found</div>;
  }


 

  const openModal = () => {
    setIsModalOpen(true);
  };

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

  // Determine the bank based on requestType
  // const bankOption = requestType === 'Managed by Jagedo' ? 'kcb' : 'coop';
  // console.log(bankOption);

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
        amount: 1,
        accountReference: orderDetails.orderNumber,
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
        if (orderId) {
          let res = await axios.patch(
            `${SHOP_APP_URL}/orders`,
            {
              orderId,
              orderNumber: orderDetails.orderNumber,
              status: 'paid',
              metadata: {
                ...orderDetails.metadata,
                paymentStatus: 'paid',
                stage: 'active',
              },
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
    }
  };

  const openInvoice = () => {
    router.push(`${routes.customers.activeOrderDetails}?id=${orderDetails.orderId}`);
  }

  

  const markDelivered = async () => {
    try {
      let res = await axios.patch(
        `${SHOP_APP_URL}/orders`,
        {
          orderId,
          orderNumber: orderDetails.orderNumber,
          shipmentStatus: 'delivered',
        },
        {
          headers: {
            Authorization: process.env.NEXT_PUBLIC_SECRET_AUTH_TOKEN,
          },
        }
      );

      const response = await res.data;

      if (response.success) {
        toast.success(<Text as="b">Order marked as delivered successfully</Text>);
        // router.refresh();
        // router.push(routeAfterPayment);
      }
    } catch (error) {
      console.log(error);
      toast.error('Failed to mark order as delivered. Please try again.');
    }
  }

  // Function to handle downloading as PDF
  const handleDownload = () => {
    const element = componentRef.current;
    if (element) {
      // Temporarily hide buttons during PDF generation
      const buttons = document.querySelectorAll('.hidden-print');
      buttons.forEach((button) => button.classList.add('invisible'));

      // PDF generation options
      const opt = {
        margin: 0.5,
        filename: 'invoice.pdf',
        image: { type: 'jpeg', quality: 0.98 },
        html2canvas: { scale: 2 },
        jsPDF: { unit: 'in', format: 'letter', orientation: 'portrait' },
      };

      html2pdf()
        .set(opt)
        .from(element)
        .save()
        .then(() => {
          // Show buttons again after PDF generation
          buttons.forEach((button) => button.classList.remove('invisible'));
        });
    }
  };



  return (
    <section>
      <div id='orderDetailsPageGHSGAHGHDGAKSJASIJAISJAIS' className="rounded-2xl @container bg-gray-50 p-2 border rounded-2xl shadow-md bg-white">
        {
          order.status?.paymentStatus === 'paid' ? (
            <div className="mt-4 flex justify-between w-full xs:items-center xs:gap-2">
              <Title as="h4" className="font-semibold @2xl:mb-5">
                {
                  order.status?.paymentStatus === "pending" ? (
                    <Badge color="warning">PENDING</Badge>
                  ) : order.status?.paymentStatus === "delivered" ? (
                    <Badge color="primary">SHIPPED</Badge>
                  ) : order.status?.paymentStatus === "paid" ? (
                    <Badge color="success">PAID</Badge>
                  ) : order.status?.paymentStatus === "cancelled" ? (
                    <Badge color="danger">CANCELLED</Badge>
                  ) : (
                    <Badge color="warning">PENDING</Badge>
                  )
                }
              </Title>
              {
                order.status.shipmentStatus === 'delivered' ? (
                  <button onClick={markDelivered} disabled className="bg-green-500 text-white px-4 py-2 rounded">DELIVERED</button>

                ) : (
                  <>
                    <button onClick={markDelivered} className="bg-blue-500 text-white px-4 py-2 rounded">MARK DELIVERED</button>
                  </>
                )
              }

            </div>
          ) : (
            <>

            </>
          )
        }
        <div className="mt-4 border p-4 rounded-2xl shadow-md bg-white">

          <div className="space-y-2">
            <div className="space-y-2 pt-2 pb-1 border-b-2">
              <h6>{
                order.category === "customproducts" ? "FUNDI"
                  : order.category === "hardware" ? "HARDWARE"
                    : order.category === "designs" ? "PROFESSIONAL"
                      : order.category === "machinery" ? "CONTRACTOR"
                        : "SERVICE PROVIDER"
              } CONTACT INFORMATION</h6>
              <div className="space-y-2 pt-2 pb-2">
                <div>
                  <a href='#'>{sp.email}</a>
                </div>
                <p>MOBILE - {sp.phone}</p>
                {/* <small>Address - {order.shippingAddress.address1}</small>
                <small>{order.shippingAddress.address2}</small>
                <p><strong>Order Date:</strong> {new Date(order.createdAt).toLocaleString()}</p> */}
              </div>
            </div>
            <div className="space-y-2 pt-2 pb-1 border-b-2">
              <h6>CUSTOMER CONTACT INFORMATION</h6>
              <div className="space-y-2 pt-2 pb-2">
                <div>
                  <a href='#'>{order.customer.email}</a>
                </div>
                <p>MOBILE - {order.shippingAddress.telephone}</p>
                <small>Address - {order.shippingAddress.address1}</small>
                <small>{order.shippingAddress.address2}</small>
                <p><strong>Order Date:</strong> {new Date(order.createdAt).toLocaleString()}</p>
              </div>
            </div>
            <div className="space-y-2 pt-2 pb-1 border-b-2 mt-2">
              <div className="space-y-2 pt-2 pb-2 md:grid md:grid-cols-2 md:gap-4">
                <div>
                  <h6>SHIPPING ADDRESS</h6>
                  <p>{order.shippingAddress.email}</p>
                  <p>{order.shippingAddress.country} - {order.shippingAddress.city}</p>
                  <p>Shipping Method - {order.shippingMethodName}</p>
                  <p>Payment Method - {order.paymentMethodName}</p>
                </div>
                <div>
                  <h6>BILLING ADDRESS</h6>
                  <p>{order.customer.email}</p>
                  <p>{order.shippingAddress.address1}</p>
                </div>
              </div>
            </div>
          </div>
        </div>
        <div className="border mt-4 p-4 rounded-2xl shadow-md bg-white">
          {
            order.status?.shipmentStatus === "processing" ? (
              <Badge color="warning">PROCESSING</Badge>
            ) : order.status?.shipmentStatus === "shipped" ? (
              <Badge color="primary">SHIPPED</Badge>
            ) : order.status?.shipmentStatus === "delivered" ? (
              <Badge color="success">DELIVERED</Badge>
            ) : order.status?.shipmentStatus === "cancelled" ? (
              <Badge color="danger">CANCELLED</Badge>
            ) : (
              <Badge color="warning">PENDING</Badge>
            )
          }
          <h3 className="text-lg font-semibold">Order Items</h3>
          {order.items && order.items.length > 0 ? (
            <>
              <ul>
                {order.items.map((item: any, index: number) => (
                  <li key={index} className="flex items-center space-x-4">
                    <div className="w-full md:w-1/3 flex flex-col md:flex-row items-center justify-start space-x-1 space-y-1 md:space-y-0">
                      <div className="w-1/5 flex-shrink-0">
                        {index + 1}
                      </div>
                      <div className="w-1/5 h-10 flex items-center justify-center flex-shrink-0">
                        <div className="w-1/2 h-full relative">
                          {
                            item.thumbnail ? (
                              <Image src={item.thumbnail} alt={item?.name} layout="fill" objectFit="contain" className="border" />
                            ) : (
                              <Image src="/images/no-image-available.png" alt={item?.name} layout="fill" objectFit="contain" className="border" />
                            )
                          }
                        </div>
                      </div>
                      <p className="text-center flex-shrink-0"><strong>{item.name}</strong></p>
                    </div>
                    <div className="w-1/5 flex-shrink-0">
                      <p>KES {Number.parseFloat(item.price).toFixed(2)} x {item.qty}</p>
                    </div>
                    <div className="w-1/5 flex-shrink-0">
                      <p>KES {Number.parseFloat(item.lineTotal).toFixed(2)}</p>
                    </div>
                  </li>
                ))}
              </ul>
            </>
          ) : (
            <p>No items in the order.</p>
          )}
        </div>

        <div className="mt-4 border p-4 rounded-2xl shadow-md bg-white">
          <div className="space-y-2 pt-2 pb-1 border-b-2">
            <h6 className="font-bold">TOTAL</h6>
            <div className="space-y-2 pt-2 pb-2 flex justify-between">
              <div>Order Total</div>
              <div>{Number.parseFloat(order.grandTotal).toFixed(2)}</div>
            </div>
            <div className="space-y-2 pt-2 pb-2 flex justify-between">
              <div>Shipping Amount</div>
              <div>{sp?.shippingFee?.toFixed(2) ?? 0}</div>
            </div>
            <div className="space-y-2 pt-2 pb-2 flex justify-between">
              <div>Total Amount</div>
              <div>{total?.toFixed(2) ?? 0}</div>
            </div>
          </div>
        </div>


      </div>
      <div className="mt-4 flex justify-between w-full xs:items-center xs:gap-2">
        {
          spType !== "NA" && (
            <Button onClick={openInvoice} className="mt-4 bg-blue-500 text-white px-4 py-2 rounded">
              View Invoice
            </Button>
          )
        }
        {
          order.status?.paymentStatus === 'paid' ? (
            <>
            </>
          ) : (
            <>
              {
                spType !== "NA" && (
                  order.status.paymentStatus !== 'paid' && (
                    <Button onClick={openModal} className="mt-4 bg-blue-500 text-white px-4 py-2 rounded">
                      Pay
                    </Button>
                  )
                )
              }
            </>
          )
        }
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
                      <div className="mt-4 flex flex-col justify-center xs:flex-row xs:items-center xs:gap-2">
                        <button onClick={handlePrint} className="bg-blue-500 text-white px-4 py-2 rounded">Print/Export</button>
                      </div>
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
    </section>
  );
}
