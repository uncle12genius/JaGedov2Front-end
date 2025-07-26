'use client';
import Table from 'rc-table';
import React, { useState } from 'react';
import { Badge, Button, Input, Title, } from "rizzui";
import Image from 'next/image';
import { Label } from 'recharts';
import toast from 'react-hot-toast';
import axios from 'axios';
import { SHOP_APP_URL } from '@/lib/axios';
import { useRouter } from 'next/router';
import { routes } from '@/config/routes';
import { useSession } from 'next-auth/react';
import { stat } from 'fs';

export default function HardwareViewOrder({ orderDetails, orderId }: { orderDetails: any; orderId: string }) {
	console.log(orderDetails, 'orderDetails');
	const session = useSession();
	const assetId = session.data?.user?.metadata?.assetId;
	const email = session.data?.user?.email;
	const order = orderDetails;
	const myQuote = order.metadata?.serviceProviders.find((provider: any) => provider?.serviceProvider?.serviceProviderAssetIds === assetId || provider?.serviceProvider?.serviceProviderIds === assetId);
	const [shippingFee, setShippingFee] = React.useState<number | undefined>(myQuote?.serviceProvider?.shippingFee);
	const [loading, setLoading] = React.useState<boolean>(false);

	const [isModalOpen, setIsModalOpen] = useState(false);

	const openModal = () => {
		setIsModalOpen(true);
	};

	const closeModal = () => {
		setIsModalOpen(false);
	};
	console.log(email);
	const spType = order.metadata?.contractor
	? 'contractor'
	: order.metadata?.professional
	? 'professional'
	: order.metadata?.hardware
	? 'hardware'
	: order.metadata?.fundi
	? 'fundi'
	: '';
	console.log(spType, 'spType');
	console.log(order, 'order');
	console.log(assetId, 'assetId');

	// const order = orderDetails;
	if (!order) {
		return <div>No order found</div>;
	}

	const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
		setShippingFee(Number(e.target.value));
	}

	// const myQuote = order.metadata.serviceProviders.find((provider: any) => provider.serviceProvider.serviceProviderAssetIds === assetId || provider.serviceProvider.serviceProviderIds === assetId);

	// console.log(myQuote, 'myQuote');

	// if (myQuote) {
	// 	console.log(myQuote.serviceProvider.shippingFee, 'shippingFee');
	// }

	if (!order) {
		return <div>No order found</div>;
	}

	const HardwareAddShippingFee = async (
		orderId: string,
		order: any
	) => {
		try {

			const obj = {
				serviceProviderRfqs: {
					shippingFee: shippingFee,
				},
				status: 'quoted',
			}
			const updatedServiceProviders = order?.metadata?.serviceProviders.map((provider: any, index: any) => {
				if (provider?.serviceProvider?.serviceProviderAssetIds === assetId || provider?.serviceProvider?.serviceProviderIds === assetId) {
					return {
						...provider,
						serviceProvider: {
							...provider.serviceProvider,
							shippingFee: shippingFee,
							status: 'quoted',
							id: index,
						},
					};
				}
				return provider;
			});
			console.log('Assigning hardware:', updatedServiceProviders);
			const res = await axios.patch(
				`${SHOP_APP_URL}/orders`,
				{
					orderId: orderId,
					orderNumber: order.orderNumber,
					metadata: {
						[spType]: {
							...order.metadata[spType],
							shippingFee: shippingFee,
						},
						serviceProviders: updatedServiceProviders,
					},
				},
				{
					headers: {
						Authorization: process.env.NEXT_PUBLIC_SECRET_AUTH_TOKEN,
					},
				}
			);

			const response = await res.data;
			return response;
			// const responses = await Promise.all(patchRequests);
		} catch (error) {
			toast.error('Error adding Shipping fee');
		}
	};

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

	const updatedServiceProviders = order.metadata?.serviceProviders.map((provider: any) => {
		if (provider?.serviceProvider?.serviceProviderAssetIds === assetId || provider?.serviceProvider?.serviceProviderIds === assetId || provider?.serviceProvider?.serviceProviderEmail === email) {
			return {
				...provider,
				serviceProvider: {
					...provider.serviceProvider,
					shippingFee: shippingFee,
					status: 'quoted',
				},
			};
		}
		return provider;
	});

	console.log('updatedServiceProviders:', updatedServiceProviders);
	console.log('Assigning hardware:', assetId);

	const inTransit = async () => {
		if (orderId) {
			const res = await axios.patch(
				`${SHOP_APP_URL}/orders`,
				{
					orderId: orderId,
					status: {
						shipmentStatus: 'transit',
					},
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
	const addShippingFee = async () => {
		if (shippingFee === undefined || shippingFee <= 0) {
			toast.error(
				'Add Shipping Fee.'
			);
			return;
		}

		const updatedServiceProviders = order?.metadata?.serviceProviders.map((provider: any) => {
			if (provider?.serviceProvider?.serviceProviderAssetIds === assetId || provider?.serviceProvider?.serviceProviderIds === assetId || provider?.serviceProvider?.serviceProviderEmail === email) {
				return {
					...provider,
					serviceProvider: {
						...provider.serviceProvider,
						shippingFee: shippingFee,
						status: 'quoted',
					},
				};
			}
			return provider;
		});

		console.log('Assigning professionals:', updatedServiceProviders);

		// setLoading(true); // Start loading

		if (orderId) {
			const result = await HardwareAddShippingFee(orderId, order);
			if (result) {
				toast.success('Shipping Fee added!');
				// window.location.href = '/hardware/orders';
				// router.push(routes.hardwares.orders);
			} else {
				toast.error('Assignment failed please try again later');
			}
			setLoading(false); // End loading
		} else {
			toast.error('Order ID is missing. Please try again.');
		}
		closeModal();
	}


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
								order.status.shipmentStatus === 'processing' ? (
									<button onClick={markDelivered} className="bg-blue-500 text-white px-4 py-2 rounded">MARK DELIVERED</button>
								) : (
									<>
										<button onClick={markDelivered} disabled className="bg-green-500 text-white px-4 py-2 rounded">DELIVERED</button>
									</>
								)
							}

						</div>
					) : (
						<>

						</>
					)
				}
				{/* <div className="mt-4 border p-4 rounded-2xl shadow-lg bg-white relative">					
					<h2 className="text-xl font-bold mb-4">Customer</h2>
					<div className="space-y-2">
						<div className="space-y-2 pt-2 pb-1 border-b-2">
							<h6><strong>{order.customer.fullName}</strong> </h6>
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
				</div> */}

				<div className="">
					<span className="text-lg font-bold">Customer Details available after won bid</span>
					<p className="text-lg font-bold">Awaiting Admin Approval</p>
				</div>

				<div className="border mt-4 p-4 rounded-2xl shadow-md bg-white">
					<h2>ORDER #{order.orderNumber}</h2>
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
							{
								myQuote?.serviceProvider?.shippingFee ? (
									<div>{myQuote?.serviceProvider?.shippingFee.toFixed(2)}</div>
								) : (
									<div>{shippingFee?.toFixed(2) ?? 0}</div>
								)
							}
						</div>
						<div className="space-y-2 pt-2 pb-2 flex justify-between">
							<div>Total Amount</div>
							<div>{(Number.parseFloat(order.grandTotal) + (shippingFee ?? 0)).toFixed(2)}</div>
						</div>
					</div>
				</div>
			</div>
			<div className="mt-4">
				<Label>Shipping Fee</Label>
				<Input type="number" value={shippingFee} placeholder="Enter shipping fee" onChange={handleChange} />
				{/* <button onClick={addShippingFee} className="bg-blue-500 text-white mt-2 px-4 py-2 rounded">Add Shipping Fee</button> */}
				<Button onClick={openModal} className="mt-4 bg-blue-500 text-white px-4 py-2 rounded">
					Update Shipping Fee Bid
				</Button>
				{isModalOpen && (
					<div className="fixed inset-0 flex items-center justify-center bg-black bg-opacity-50">
						<div className="bg-white p-4 rounded shadow-lg">
							<div className="space-y-2">
								<h2>Confirm Shipping Fee</h2>
								<Input type="number" value={shippingFee} placeholder="Enter shipping fee" onChange={handleChange} />
								<button onClick={addShippingFee} className="bg-blue-500 text-white mt-2 px-4 py-2 rounded">CONFIRM</button>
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
