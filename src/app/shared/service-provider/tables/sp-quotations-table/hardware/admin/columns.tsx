'use client';

import { HeaderCell } from '@/components/ui/table';
import { Text, Badge } from 'rizzui';
import Link from 'next/link';
import { routes } from '@/config/routes';
import DateCell from '@/components/ui/date-cell';

type Columns = {
  data: any[];
  sortConfig?: any;
  handleSelectAll: any;
  checkedItems: string[];
  onDeleteItem: (id: string) => void;
  onHeaderCellClick: (value: string) => void;
  onChecked?: (id: string) => void;
};

function getStatusBadge(status: string) {
  switch (status.toLowerCase()) {
    case 'under review':
      return (
        <div className="flex items-center">
          <Badge color="warning" renderAsDot />
          <Text className="ms-2 font-medium text-orange-dark">{status}</Text>
        </div>
      );
    case 'closed':
      return (
        <div className="flex items-center">
          <Badge color="success" renderAsDot />
          <Text className="ms-2 font-medium text-green-dark">{status}</Text>
        </div>
      );
    default:
      return (
        <div className="flex items-center">
          <Badge renderAsDot className="bg-gray-400" />
          <Text className="ms-2 font-medium text-gray-600">{status}</Text>
        </div>
      );
  }
}

export const getColumns = ({
  data,
  onChecked,
  sortConfig,
  checkedItems,
  onDeleteItem,
  handleSelectAll,
  onHeaderCellClick,
}: Columns) => [
  {
    title: <HeaderCell title="No." />,
    dataIndex: 'number',
    key: 'number',
    width: 50,
    render: (number: string) => (
      <Text className="text-sm text-gray-900 dark:text-gray-700">{number}</Text>
    ),
  },

  {
    title: <HeaderCell title="ORDER NUMBER" />,
    dataIndex: 'orderNumber',
    key: 'orderNumber',
    width: 10,
    render: (orderNumber: any) => (
      // <Text>#{id}</Text>
      <Text className="text-sm text-gray-900 dark:text-gray-700">#{orderNumber}</Text>
    ),
  },

  {
    title: <HeaderCell title="DATE" className="uppercase" />,
    dataIndex: 'date',
    key: 'date',
    width: 100,
    render: (date: Date) => <DateCell date={date} />,
  },

  {
    title: <HeaderCell title="CUSTOMER EMAIL" />,
    dataIndex: 'customerEmail',
    key: 'customerEmail',
    width: 100,
    render: (customerEmail: any) => (
      <Text className="text-sm text-gray-900 dark:text-gray-700">
        {customerEmail}
      </Text>
        ),
      },
      {
        title: <HeaderCell title="CUSTOMER NAME" />,
        dataIndex: 'shippingAddress',
        key: 'shippingAddress',
        width: 100,
        render: (customer: any, shippingAddress: any, billingAddress: any) => (
      <Text className="text-sm text-gray-900 dark:text-gray-700">
        {customer.fullName ?? shippingAddress.fullName ?? billingAddress.fullName}
      </Text>
        ),
      },
      {
        title: <HeaderCell title="COUNTY" />,
        dataIndex: 'shippingAddress',
        key: 'shippingAddress',
        width: 100,
        render: (shippingAddress: any) => (
      <Text className="text-sm text-gray-900 dark:text-gray-700">
        {shippingAddress.city}
      </Text>
    ),
  },

  {
    title: <HeaderCell title="SHIPMENT STATUS" />,
    dataIndex: 'shipmentStatus',
    key: 'shipmentStatus',
    width: 100,
    render: (shipmentStatus: any) => (
      <Text className="text-sm text-gray-900 dark:text-gray-700">
        {shipmentStatus}
      </Text>
    ),
  },

  {
    title: <HeaderCell title="PAYMENT STATUS" />,
    dataIndex: 'paymentStatus',
    key: 'paymentStatus',
    width: 200,
    render: (paymentStatus: any) => (
      <Text className="text-sm text-gray-900 dark:text-gray-700">
        {paymentStatus}
      </Text>
    ),
  },

  {
    title: <HeaderCell title="TOTAL" />,
    dataIndex: 'grandTotal',
    key: 'grandTotal',
    width: 100,
    render: (grandTotal: any) => (
      <Text className="text-sm text-gray-900 dark:text-gray-700">{Number.parseFloat(grandTotal).toFixed(2)}</Text>
    ),
  },

  // {
  //   title: <HeaderCell title="Sub-County" />,
  //   dataIndex: 'subCounty',
  //   key: 'subCounty',
  //   width: 100,
  //   render: (subCounty: string) => (
  //     <Text className="text-sm text-gray-900 dark:text-gray-700">
  //       {subCounty}
  //     </Text>
  //   ),
  // },

  // {
  //   title: <HeaderCell title="Status" />,
  //   dataIndex: 'status',
  //   key: 'status',
  //   width: 100,
  //   render: (value: string) => getStatusBadge(value),
  // },

  {
    title: <HeaderCell title="Action" />,
    dataIndex: 'route',
    key: 'action',
    width: 100,
    render: (route: string, row: any) => (
      <div className="gap-3 pe-3">
        <Link
          href={route}
        >
          <Text className="text-sm text-green-600">View</Text>
        </Link>
      </div>
    ),
  },
];
