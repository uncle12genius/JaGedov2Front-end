'use client';
import React from 'react';
import { Badge, } from "rizzui";
import Image from 'next/image';
import { routes } from '@/config/routes';
import { useRouter } from 'next/navigation';

export default function AdminViewOrder({ orderDetails, orderId }: { orderDetails: any; orderId: string }) {
	const router = useRouter();
	const order = orderDetails;
	
	if (!order) {
		return <div>No order found</div>;
	}

	const attributes = order.items[0]?.attributes ?? [];
	if (attributes.length > 0) {
		console.log('attributes:', attributes);
	}

	const userName = attributes.find((attr: any) => attr.name === 'Owner Jagedo Username')?.value ?? "";
	const userEmail = attributes.find((attr: any) => attr.name === 'Owner Jagedo Email')?.value ?? "";
	const userPhone = attributes.find((attr: any) => attr.name === 'Owner Jagedo Phone Number')?.value ?? "";
	console.log('userName:', userName);
	console.log('userEmail:', userEmail);
	console.log('userPhone:', userPhone);

	// const handleSubmit = async () => {
	// 	router.push(
	// 		`${routes.admin.assignHardwareShop}?orderId=${orderDetails?.orderId}&orderNumber=${orderDetails?.orderNumber}&county=${orderDetails.shippingAddress?.province}&category=hardware`
	// 	);
	// };

	const handleSubmit = async () => {
		if (order.category === "customproducts") {
			if (userEmail === "" || userName === "" || userPhone === "") {
				alert('Fundi Details Not found');
				return;
			}
			router.push(
				`${routes.admin.assignFundiShop}?orderId=${orderDetails?.orderId}&orderNumber=${orderDetails?.orderNumber}&userEmail=${userEmail}&userPhone=${userPhone}&county=${orderDetails.shippingAddress?.province}&category=fundi`
			);
		} else if (order.category === "designs") {
			if (userEmail === "" || userName === "" || userPhone === "") {
				alert('Fundi Details Not found');
				return;
			}
			router.push(
				`${routes.admin.assignProfessionalShop}?orderId=${orderDetails?.orderId}&orderNumber=${orderDetails?.orderNumber}&userEmail=${userEmail}&userPhone=${userPhone}&county=${orderDetails.shippingAddress?.province}&category=professional`
			);
		} else if (order.category === "machinery") {
			router.push(
				`${routes.admin.assignContractorShop}?orderId=${orderDetails?.orderId}&orderNumber=${orderDetails?.orderNumber}&county=${orderDetails.shippingAddress?.province}&category=contractor`
			);
		} else if (order.category === "hardware") {
			router.push(
				`${routes.admin.assignHardwareShop}?orderId=${orderDetails?.orderId}&orderNumber=${orderDetails?.orderNumber}&county=${orderDetails.shippingAddress?.province}&category=hardware`
			);
		}
	};


	const viewQuotation = async () => {
		router.push(
			`${routes.admin.quotedOrderDetails}?id=${orderDetails?.orderId}&orderId=${orderDetails?.orderId}&orderNumber=${orderDetails?.orderNumber}`
		);
	}

	return (
		<section>
			<div id='orderDetailsPage' className="rounded-2xl @container bg-gray-50 p-2 border rounded-2xl shadow-md bg-white">

				<div className="mt-4 border p-4 rounded-2xl shadow-md bg-white">
					<h2 className="text-xl font-bold mb-4">Customer</h2>
					<div className="space-y-2">
						<div className="space-y-2 pt-2 pb-1 border-b-2">
							<h6><strong>{order.customer?.fullName}</strong> </h6>
						</div>
						<div className="space-y-2 pt-2 pb-1 border-b-2">
							<h6>CUSTOMER CONTACT INFORMATION</h6>
							<div className="space-y-2 pt-2 pb-2">
								<div>
									<a href='#'>{order.customer?.email}</a>
								</div>
								<p>MOBILE - {order.shippingAddress?.telephone}</p>
								<small>Address - {order.shippingAddress?.address1}</small>
								<small>{order.shippingAddress?.address2}</small>
								<p><strong>Order Date:</strong> {new Date(order.createdAt).toLocaleString()}</p>
							</div>
						</div>
						<div className="space-y-2 pt-2 pb-1 border-b-2 mt-2">
							<div className="space-y-2 pt-2 pb-2 md:grid md:grid-cols-2 md:gap-4">
								<div>
									<h6>SHIPPING ADDRESS</h6>
									<p>{order.shippingAddress?.email}</p>
									<p>{order.shippingAddress?.country} - {order.shippingAddress?.city}</p>
									<p>Shipping Method - {order.shippingMethodName}</p>
									<p>Payment Method - {order.paymentMethodName}</p>
								</div>
								<div>
									<h6>BILLING ADDRESS</h6>
									<p>{order.customer?.email}</p>
									<p>{order.shippingAddress?.address1}</p>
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
							<div>{0.00}</div>
						</div>
						<div className="space-y-2 pt-2 pb-2 flex justify-between">
							<div>Total Amount</div>
							<div>{Number.parseFloat(order.grandTotal).toFixed(2)}</div>
						</div>
					</div>
				</div>

			</div>
			{/* <div className="mt-4">
				<button onClick={handlePrint} className="bg-blue-500 text-white px-4 py-2 rounded">Print/Export</button>
			</div> */}
			{order.category === "hardware" && (
				<>
					{order.metadata?.hardware >= 0 ? (
						<div className="mt-4">
							{/* <button type='button' onClick={handleSubmit} disabled className="bg-blue-500 text-white px-4 py-2 rounded">Hardware Assigned</button> */}
							<button type='button' onClick={viewQuotation} className="bg-blue-500 text-white px-4 py-2 rounded">View Quotations</button>
						</div>
					) : (
						<div className="mt-4">
							<button type='button' onClick={handleSubmit} className="bg-blue-500 text-white px-4 py-2 rounded">Assign Hardwares</button>
						</div>
					)}
				</>
			)}
			{order.category === "customproducts" && (
				<>
					{order.metadata?.fundi ? (
						<div className="mt-4">
							{/* <button type='button' onClick={handleFundiSubmit} disabled className="bg-blue-500 text-white px-4 py-2 rounded">Fundi Assigned </button> */}
							<button type='button' onClick={viewQuotation} className="bg-blue-500 text-white px-4 py-2 rounded">View Quotations</button>
						</div>
					) : (
						<div className="mt-4">
							<button type='button' onClick={handleSubmit} className="bg-blue-500 text-white px-4 py-2 rounded">Assign Fundi</button>
						</div>
					)}
				</>
			)}
			{order.category === "designs" && (
				<>
					{order.metadata?.professional >= 0 ? (
						<div className="mt-4">
							{/* <button type='button' onClick={handleSubmit} disabled className="bg-blue-500 text-white px-4 py-2 rounded">Professional Assigned</button> */}
							<button type='button' onClick={viewQuotation} className="bg-blue-500 text-white px-4 py-2 rounded">View Quotations</button>
						</div>

					) : (
						<div className="mt-4">
							<button type='button' onClick={handleSubmit} className="bg-blue-500 text-white px-4 py-2 rounded">Assign Professionals</button>
						</div>
					)}
				</>
			)}
			{order.category === "machinery" && (
				<>
					{order.metadata?.serviceProviders?.length >= 0 ? (
						<div className="mt-4">
							{/* <button type='button' onClick={handleSubmit} disabled className="bg-blue-500 text-white px-4 py-2 rounded">Contractor Assigned</button> */}
							<button type='button' onClick={viewQuotation} className="bg-blue-500 text-white px-4 py-2 rounded">View Quotations</button>
						</div>
					) : (
						<div className="mt-4">
							<button type='button' onClick={handleSubmit} className="bg-blue-500 text-white px-4 py-2 rounded">Assign Contractors</button>
						</div>
					)}
				</>
			)}
			{!order.category && (
				<>
					<p>No category found</p>
				</>
			)}
		</section>
	);
}
