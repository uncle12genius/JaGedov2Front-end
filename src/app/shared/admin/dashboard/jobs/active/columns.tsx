'use client';

import { HeaderCell } from '@/components/ui/table';
import { Text, Checkbox, ActionIcon, Tooltip, Select, Badge } from 'rizzui';
import DateCell from '@/components/ui/date-cell';
import Link from 'next/link';
import { routes } from '@/config/routes';

function getStatusBadge(status: string) {
  switch (status.toLowerCase()) {
    case 'active':
      return (
        <div className="flex items-center">
          <Badge color="primary" renderAsDot />
          <Text className="ms-2 font-medium text-blue-dark">{status}</Text>
        </div>
      );
    case 'pending approval':
      return (
        <div className="flex items-center">
          <Badge color="warning" renderAsDot />
          <Text className="ms-2 font-medium text-orange-dark">{status}</Text>
        </div>
      );
    default:
      return (
        <div className="flex items-center">
          <Badge color="warning" renderAsDot className="bg-gray-400" />
          <Text className="ms-2 font-medium text-gray-600">{status}</Text>
        </div>
      );
  }
}

type Columns = {
  data: any[];
  sortConfig?: any;
  handleSelectAll: any;
  checkedItems: string[];
  onDeleteItem: (id: string) => void;
  onHeaderCellClick: (value: string) => void;
  onChecked?: (id: string) => void;
};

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
    title: <HeaderCell title="NUMBER" />,
    dataIndex: 'number',
    key: 'number',
    width: 10,
    render: (number: string) => <Text>{number}</Text>,
  },

  {
    title: <HeaderCell title="JOB NO" />,
    dataIndex: 'id',
    key: 'id',
    width: 10,
    render: (id: string) => <Text>JOB#{id}</Text>,
  },

  {
    title: <HeaderCell title="Created Date" className="uppercase" />,
    dataIndex: 'date',
    key: 'date',
    width: 150,
    render: (date: Date) => <DateCell date={date} />,
  },
  {
    title: <HeaderCell title="Category" className="uppercase" />,
    dataIndex: 'category',
    key: 'category',
    width: 20,
    render: (category: string) => <Text>{category}</Text>,
  },
  {
    title: <HeaderCell title="Sub Category" className="uppercase" />,
    dataIndex: 'subCategory',
    key: 'subCategory',
    width: 50,
    render: (subCategory: string) => <Text>{subCategory}</Text>,
  },
  {
    title: <HeaderCell title="Request Type" className="uppercase" />,
    dataIndex: 'requestType',
    key: 'requestType',
    width: 150,
    render: (requestType: string) => <Text>{requestType}</Text>,
  },

  {
    title: <HeaderCell title="County" />,
    dataIndex: 'county',
    key: 'county',
    width: 50,
    render: (county: string) => <Text>{county}</Text>,
  },

  {
    title: <HeaderCell title="Sub County" />,
    dataIndex: 'subCounty',
    key: 'subCounty',
    width: 50,
    render: (subCounty: string) => <Text>{subCounty}</Text>,
  },

  {
    title: <HeaderCell title="Status" />,
    dataIndex: 'status',
    key: 'status',
    width: 50,
    render: (value: string) => getStatusBadge(value),
  },

  {
    // Need to avoid this issue -> <td> elements in a large <table> do not have table headers.
    title: <HeaderCell title="Actions" />,
    dataIndex: 'id',
    key: 'action',
    width: 50,
    render: (id: string, row: any) => (
      <div className="flex items-center ">
        <Link href={{ pathname: routes.admin.activeJobDetails, query: { id } }}>
          <Text className="text-sm text-green-600">View</Text>
        </Link>
      </div>
    ),
  },
];
