'use client';
import WidgetCard from '@/components/cards/widget-card';
import TrendingUpIcon from '@/components/icons/trending-up';
import { Title } from 'rizzui';
import cn from '@/utils/class-names';
import {
  ResponsiveContainer,
  XAxis,
  YAxis,
  Bar,
  LabelList,
  ComposedChart,
} from 'recharts';
import SimpleBar from 'simplebar-react';
import { formatNumber } from '@/utils/format-number';
import { routes } from '@/config/routes';
import { useRouter } from 'next/navigation';
import { useSession } from 'next-auth/react';
import { useEffect, useState } from 'react';
// import axios from 'axios';
import axios, { BASE_URL } from '@/lib/axios';

type JobSliderData = {
  name: string;
  total: number;
  fill: string;
  link: string;
};
const initialData: JobSliderData[] = [
  {
    name: 'New Orders',
    total: 0,
    fill: '#2B7F75',
    link: routes.hardwares.orders,
  },
  {
    name: 'Quoted Orders',
    total: 0,
    fill: '#2B7F75',
    link: routes.hardwares.quotedOrders,
  },
  {
    name: 'Active Orders',
    total: 0,
    fill: '#04364A',
    link: routes.hardwares.activeOrders,
  },
  {
    name: 'Complete Orders',
    total: 0,
    fill: '#64CCC5',
    link: routes.hardwares.completeOrders,
  }
];

const userRoleData: Record<string, JobSliderData[]> = {
  hardware: [
    {
      name: 'New Orders',
      total: 3,
      fill: '#2B7F75',
      link: routes.serviceProvider.contractor.requisitions,
    },
    {
      name: 'Quoted Orders',
      total: 0,
      fill: '#FFD66B',
      link: routes.serviceProvider.contractor.quotations,
    },
    {
      name: 'Active Orders',
      total: 0,
      fill: '#04364A',
      link: routes.serviceProvider.contractor.activeJobs,
    },
    {
      name: 'Complete Orders',
      total: 0,
      fill: '#64CCC5',
      link: routes.serviceProvider.contractor.completedJobs,
    }
  ],
};

export default function OrdersSlider({ className, orders }: { className?: string, orders: any }) {
  // console.log(orders, 'order123');
  const { data: session } = useSession();
  const router = useRouter();
  const [data, setData] = useState<JobSliderData[]>(initialData); // State to store the data
  const userId = session?.user.userId;
  const userRole = session?.user.metadata.role;
  const assetId = session?.user.metadata.assetId;
  let newOrders = orders.filter(
    (quotation: {
      metadata: {
        selectedServiceProvider: undefined; serviceProviders: {
          serviceProvider: {
            status: string; serviceProviderIds: string, serviceProviderAssetIds: string
          }
        }[]
      }
    }) => {
      return quotation.metadata?.serviceProviders.some(
        (provider) => ((provider.serviceProvider.serviceProviderIds === assetId || provider.serviceProvider.serviceProviderAssetIds === assetId) && provider.serviceProvider.status === "assigned")
      ) && quotation.metadata?.selectedServiceProvider === undefined || null;
    }
  );

  let quotedOrders = orders.filter(
    (quotation: {
      metadata: {
        selectedServiceProvider: number; serviceProviders: {
          serviceProvider: {
            status: string; serviceProviderIds: string, serviceProviderAssetIds: string
          }
        }[]
      }
    }) => {
      return quotation.metadata?.serviceProviders.some(
        (provider) => ((provider.serviceProvider.serviceProviderIds === assetId || provider.serviceProvider.serviceProviderAssetIds === assetId) && provider.serviceProvider.status === "quoted")
      ) && quotation.metadata?.selectedServiceProvider === undefined || null;
    }
  );
  quotedOrders.filter(
    (quotation: {
      metadata: {
        selectedServiceProvider: undefined; serviceProviders: {
          serviceProvider: {
            serviceProviderIds: string | undefined;
            serviceProviderAssetIds: string | undefined; status: string, shippingFee: string
          }
        }[]
      }
    }) => {
      return quotation.metadata?.serviceProviders.some(
        (provider) => (provider.serviceProvider.status === "quoted" && typeof provider.serviceProvider?.shippingFee === 'number' && !isNaN(provider.serviceProvider?.shippingFee))
          && provider.serviceProvider.serviceProviderIds === assetId || provider.serviceProvider.serviceProviderAssetIds === assetId
      )
    }
  );

  let activeOrders = orders.filter(
    (quotation: {
      status: any; metadata: {
        selectedServiceProvider: number; serviceProviders: {
          serviceProvider: {
            status: string; serviceProviderIds: string, serviceProviderAssetIds: string
          }
        }[]
      }
    }) => {
      return (quotation.metadata?.serviceProviders[quotation.metadata?.selectedServiceProvider]?.serviceProvider?.serviceProviderAssetIds === assetId || quotation.metadata?.serviceProviders[quotation.metadata?.selectedServiceProvider]?.serviceProvider?.serviceProviderIds === assetId) && quotation.status.paymentStatus === "paid" && quotation.status.shipmentStatus != 'delivered';
    }
  );

  let completeOrders = orders.filter(
    (quotation: {
      status: any; metadata: {
        selectedServiceProvider: number; serviceProviders: {
          serviceProvider: {
            status: string; serviceProviderIds: string, serviceProviderAssetIds: string
          }
        }[]
      }
    }) => {
      return (quotation.metadata?.serviceProviders[quotation.metadata?.selectedServiceProvider]?.serviceProvider?.serviceProviderAssetIds === assetId || quotation.metadata?.serviceProviders[quotation.metadata?.selectedServiceProvider]?.serviceProvider?.serviceProviderIds === assetId) && quotation.status.paymentStatus === "paid" && quotation.status.shipmentStatus === 'delivered';
    }
  );

  useEffect(() => {
    setData(prev => {
      return prev.map(item => {
        switch (item.name) {
          case 'Requests':
            return { ...item, total: newOrders.length };
          case 'Quotations':
            return { ...item, total: quotedOrders.length };
          case 'Active':
            return { ...item, total: activeOrders.length };
          case 'Completed':
            return { ...item, total: completeOrders.length };
          case 'Reviews':
            return { ...item, total: completeOrders.length };
          default:
            return item;
        }
      });
    })
  }, [orders]);

  const handleBarClick = (data: { link: any }) => {
    const { link } = data;
    if (link) {
      router.push(link);
    }
  };

  return (
    <WidgetCard
      title="All Orders"
      titleClassName="text-gray-800 sm:text-sm font-inter"
      headerClassName="items-center"
      className={cn('@container', className)}
    >
      <div className="-mt-2 mb-2 flex items-center @lg:mt-1">
        {/* Placeholder for additional content */}{' '}
      </div>

      <SimpleBar>
        <div className="h-[17rem] w-full pt-1">
          <ResponsiveContainer width="100%" height="100%">
            <ComposedChart
              layout="vertical"
              data={data}
              className="[&_.recharts-tooltip-cursor]:fill-opacity-20 dark:[&_.recharts-tooltip-cursor]:fill-opacity-10 [&_.recharts-cartesian-axis-tick-value]:fill-gray-300 dark:[&_.recharts-cartesian-axis-tick-value]:fill-gray-700 [&_path.recharts-rectangle]:!stroke-none"
            >
              <XAxis
                type="number"
                axisLine={false}
                tickLine={false}
                hide={true}
              />

              <YAxis
                dataKey="name"
                type="category"
                axisLine={false}
                tickLine={false}
                style={{ fontSize: 13, fontWeight: 500 }}
                width={100}
                className="rtl:-translate-x-24 [&_.recharts-text]:fill-gray-700"
              />

              <Bar
                dataKey="total"
                barSize={28}
                radius={[50, 50, 50, 50]}
                onClick={handleBarClick}
                className="cursor-pointer"
                minPointSize={60}
              >
                <LabelList
                  position="right"
                  dataKey="total"
                  content={<CustomizedLabel />}
                />
              </Bar>
            </ComposedChart>
          </ResponsiveContainer>
        </div>
      </SimpleBar>
    </WidgetCard>
  );
}
function CustomizedLabel(props: any) {
  const { x, y, width, height, value } = props;
  const radius = 10;
  return (
    <g>
      {' '}
      <rect
        x={x + width - 44}
        y={y + 4}
        width={40}
        height={height - 8}
        rx={radius}
        fill="#ffffff"
      />{' '}
      <text
        y={y + 1 + height / 2}
        x={x + width - 24}
        fill="currentColor"
        className="text-[13px] font-medium text-gray-800 dark:text-gray-200"
        textAnchor="middle"
        dominantBaseline="middle"
      >
        {formatNumber(value)}{' '}
      </text>
    </g>
  );
}
