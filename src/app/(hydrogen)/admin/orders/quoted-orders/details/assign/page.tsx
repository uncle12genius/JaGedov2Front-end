import PageHeader from '@/app/shared/commons/page-header';
import { metaObject } from '@/config/site.config';
import apiRequest from '@/lib/apiService';
import axios from 'axios';
import { SHOP_APP_URL } from '@/lib/axios';
import CustomerQuotedOrders from './view-quoted-orders';

export const metadata = {
  ...metaObject('Assign Service Providers'),
};

const fetchAssets = async (county: string, serviceProvider: string) => {
  try {
    const fundis = await apiRequest({
      method: 'POST',

      endpoint: `/search`,
      data: {
        query: serviceProvider,
        customAttributes: {
          // county: county,
        },
        nbResultsPerPage: 10000,
      },
    });
    return fundis;
  } catch (error) {
    console.error('Failed to fetch transaction details:', error);
    return null;
  }
};


interface PageProps {
  searchParams: any;
}

export default async function ViewQuotedOrders({
  searchParams,
}: PageProps) {
  // const requestId = searchParams.requestId;
  const county = searchParams.county;
  const orderId = searchParams.orderId;
  const orderNumber = searchParams.orderNumber;
  const category = searchParams.category;

  const hardwaresAccounts = await fetchAssets("", 'Hardware');
  const hardwareAccountsList =
  hardwaresAccounts?.results.map((item: any, index: number) => {
      return {
        no: index + 1,
        id: item.id || '',
        spId: item.metadata.userId,
        userId: item.metadata.userId,
        date: item.metadata?.date || '',
        firstName: item.metadata.firstName,
        lastName: item.metadata?.lastName,
        phone: item.metadata.phone,
        email: item.metadata.email || '',
        category: item.metadata.category,
        profession: item.metadata?.profession || '',
        level: item.metadata.level || '',
        county: item.metadata?.county || '',
        subCounty: item.metadata?.subCounty || '',
      };
    }) || [];


    const fetchOrder = async (id: any) => {
      const res = await axios.get(
        `${SHOP_APP_URL}/orderDetails?orderId=${id}`
      );
      const data = await res.data;
      return data;
    };
  
    const order = await fetchOrder(orderId);



  const pageHeader = {
    title: `ORDER NUMBER #${orderNumber} - Customer Forwading for payment`,
  };

  return (
    <div className="@container">
      <PageHeader title={pageHeader.title}></PageHeader>

      {
        order.success ? (
          <CustomerQuotedOrders order={order.data[0]} hardwareAccounts={hardwareAccountsList} />
        ) : <>
          <div className="flex justify-center items-center h-64">
            <h1 className="text-2xl text-gray-400">No order found</h1>
          </div>
        </>
      }

      <div className="mt-6">
      </div>
    </div>
  );
}
