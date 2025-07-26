'use client';

import cn from '@/utils/class-names';
import WidgetCard from '@/components/cards/widget-card';
import SimpleBar from '@/components/ui/simplebar';
import TrendingUpIcon from '@/components/icons/trending-up';
import TrendingDownIcon from '@/components/icons/trending-down';
import UserDetails from '@/components/cards/user-details';

const viewOptions = [
  {
    value: 'today',
    label: 'Today',
  },
  {
    value: 'this-week',
    label: 'This Week',
  },
];

export default function CustomerDetailsCard({
  className,
  customerDetails = {}, // Default to empty object if undefined
}: {
  className?: string;
  customerDetails: any;
}) {
  const customerType = customerDetails?.metadata?.type || ''; // Fallback to empty string if undefined

  const customerName =
    customerType === 'organization'
      ? customerDetails?.metadata?.organizationName || ''
      : `${customerDetails?.firstname || ''} ${customerDetails?.lastname || ''}`;

  const statData = [
    {
      id: '1',
      title: 'Name',
      // icon: <UserColorIcon className="h-7 w-7" />,
      graphIcon: <TrendingUpIcon className="me-1 h-4 w-4" />,
      graphColor: 'text-red',
      name: customerName, // Default empty string
      increased: false,
      percentage: '+4.40',
    },
    {
      id: '2',
      graphIcon: <TrendingUpIcon className="me-1 h-4 w-4" />,
      graphColor: 'text-green',
      title: 'Type',
      name: `${customerDetails?.metadata?.type || ''}`,
      increased: true,
      percentage: '+32.40',
    },
    {
      id: '3',
      title: 'Phone Number',
      // icon: <RevenueUpIcon className="h-7 w-7" />,
      graphIcon: <TrendingUpIcon className="me-1 h-4 w-4" />,
      graphColor: 'text-green',
      name: customerDetails?.metadata?.phone || '', // Safely access metadata
      increased: true,
      percentage: '+32.40',
    },
    {
      id: '4',
      title: 'Email Address',
      graphIcon: <TrendingDownIcon className="me-1 h-4 w-4" />,
      graphColor: 'text-red',
      name: customerDetails.email || '', // Default empty string for email
      decreased: true,
      percentage: '5.40',
    },
  ];

  function handleChange(viewType: string) {
    // console.log('viewType', viewType);
  }

  return (
    <WidgetCard
      rounded="lg"
      className={className}
      title="Customer Details"
      headerClassName="mb-2"
    >
      <SimpleBar>
        <div className="grid grid-flow-col">
          {statData.map((stat) => (
            <UserDetails
              key={stat.title + stat.id}
              title={stat.title}
              name={stat.name}
              // icon={stat.icon}
              className="min-w-[240px] border-0 p-1 @2xl:min-w-[280px] lg:p-1"
              titleClassName="capitalize"
              contentClassName="ps-5"
              iconClassName={cn('@5xl:w-20 @5xl:h-20 h-16 w-16')}
              chartClassName="hidden @[200px]:flex @[200px]:items-center h-14 w-24"
            />
          ))}
        </div>
      </SimpleBar>
    </WidgetCard>
  );
}
