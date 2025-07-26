import { metaObject } from '@/config/site.config';
import { Badge, Title } from 'rizzui';
import { getServerSession } from 'next-auth';
import { authOptions } from '@/app/api/auth/[...nextauth]/auth-options';
import axios from 'axios';
import AdminViewOrder from '@/app/shared/service-provider/view-quotation/hardware/admin';
import apiRequest from '@/lib/apiService';
import { SHOP_APP_URL } from '@/lib/axios';
import AdminViewActiveOrder from '@/app/shared/service-provider/view-quotation/hardware/admin/active';
import AdminActiveOrder from './active-job';

export const metadata = {
  ...metaObject(),
};

export default async function QuotationDetailsPage({
  searchParams,
}: {
  searchParams?: any;
}) {
  const session = await getServerSession(authOptions);

  const fetchOrder = async (id: any) => {
    const res = await axios.get(`${SHOP_APP_URL}/orderDetails?orderId=${id}`);
    const data = await res.data;
    return data;
  };

  const fetchHardwareAccounts = async () => {
    // const res = await apiRequest({
    //   url: '/hardware',
    //   method: 'GET',
    // });
    // return res;
  };

  const fetchHardwareAssets = async (
    county: string,
    serviceProvider: string,
    subCategory: string
  ) => {
    try {
      const customAttributes: any = {
        // county: county,
      };

      const hardwareShopApps = await apiRequest({
        method: 'POST',
        endpoint: `/search`,
        data: {
          query: serviceProvider,
          customAttributes: customAttributes,
          nbResultsPerPage: 10000,
        },
      });

      return hardwareShopApps;
    } catch (error) {
      console.error('Error fetching contractor assets:', error);
      return null;
    }
  };

  const hardwareAssets = await fetchHardwareAssets('', 'hardware', 'hardware');

  const orderDetails = await fetchOrder(searchParams.id);

  return (
    <>
      {/* <Title as="h4" className="mb-2 pb-5 font-semibold @2xl:mb-5">
        Order No #{orderDetails?.data[0].orderNumber} {'  '}
        {
						orderDetails?.data[0].status?.paymentStatus === "pending" ? (
							<Badge color="warning">PENDING</Badge>
						) : orderDetails?.data[0].status?.paymentStatus === "delivered" ? (
							<Badge color="primary">SHIPPED</Badge>
						) : orderDetails?.data[0].status?.paymentStatus === "paid" ? (
							<Badge color="success">PAID</Badge>
						) : orderDetails?.data[0].status?.paymentStatus === "cancelled" ? (
							<Badge color="danger">CANCELLED</Badge>
						) : (
							<Badge color="warning">PENDING</Badge>
						)
					}        
      </Title> */}

      {/* <AdminViewActiveOrder
        orderDetails={orderDetails?.data[0]}
        orderId={orderDetails?.data[0].orderId}
      /> */}
      <AdminActiveOrder
        order={orderDetails?.data[0]}
      />
    </>
  );
}
