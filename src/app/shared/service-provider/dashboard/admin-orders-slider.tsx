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
    name: 'Requests',
    total: 0,
    fill: '#2B7F75',
    link: routes.admin.orders,
  },
  {
    name: 'Quotations',
    total: 0,
    fill: '#2B7F75',
    link: routes.admin.quotedOrders,
  },
  {
    name: 'Active',
    total: 0,
    fill: '#04364A',
    link: routes.admin.activeOrders,
  },
  {
    name: 'Complete',
    total: 0,
    fill: '#64CCC5',
    link: routes.admin.completeOrders,
  },
  {
    name: 'Reviews',
    total: 0,
    fill: '#FF7D7D',
    link: routes.admin.reviews,
  },
];

const userRoleData: Record<string, JobSliderData[]> = {
  serviceProvider: [
    {
      name: 'Requests',
      total: 3,
      fill: '#2B7F75',
      link: routes.serviceProvider.contractor.requisitions,
    },
    {
      name: 'Quotations',
      total: 0,
      fill: '#FFD66B',
      link: routes.serviceProvider.contractor.quotations,
    },
    {
      name: 'Active',
      total: 0,
      fill: '#04364A',
      link: routes.serviceProvider.contractor.activeJobs,
    },
    {
      name: 'Complete',
      total: 0,
      fill: '#64CCC5',
      link: routes.serviceProvider.contractor.completedJobs,
    },
    {
      name: 'Reviews',
      total: 0,
      fill: '#FF7D7D',
      link: routes.serviceProvider.contractor.reviewedOrders,
    }
  ],
  hardware: [
    {
      name: 'Requests',
      total: 3,
      fill: '#2B7F75',
      link: routes.hardwares.orders,
    },
    {
      name: 'Quotations',
      total: 0,
      fill: '#FFD66B',
      link: routes.hardwares.quotedOrders,
    },
    {
      name: 'Active',
      total: 0,
      fill: '#04364A',
      link: routes.hardwares.activeOrders,
    },
    {
      name: 'Complete',
      total: 0,
      fill: '#64CCC5',
      link: routes.hardwares.completeOrders,
    },
    {
      name: 'Reviews',
      total: 0,
      fill: '#FF7D7D',
      link: routes.hardwares.reviewedOrders,
    }
  ],
};

export default function AdminOrdersSlider({ className }: { className?: string }) {
  const [orders, setOrders] = useState([]);
  useEffect(() => {
    const fetchOrders = async () => {
      try {
        const res = await axios.get(
          `${process.env.NEXT_PUBLIC_DOMAIN}/orderDetails`
        );
        const data = await res.data;
        console.log(data.data, 'orders');
        setOrders(data.data);
        return data;
      } catch (error) {
        console.error('Failed to fetch orders:', error);
        return null;
      }
    };
  
    const orders = fetchOrders();
    
  }, []);
  const { data: session } = useSession();
  const router = useRouter();
  const [data, setData] = useState<JobSliderData[]>(initialData); // State to store the data
  const userId = session?.user?.userId;
  const userRole = session?.user?.metadata?.role;

  const assetId = session?.user?.metadata?.assetId;
  const email = session?.user?.email;

  let customerOrders, quotedCustomerOrders, activeCustomerOrders, completeCustomerOrders, reviewCustomerOrders, contractorOrders, quotedContractorOrders, activeContractorOrders, completeContractorOrders, reviewContractorOrders, hardwareOrders, quotedHardwareOrders, activeHardwareOrders, completeHardwareOrders, reviewHardwareOrders, professionalOrders, quotedProfessionalOrders, activeProfessionalOrders, completeProfessionalOrders, reviewProfessionalOrders, fundiOrders, quotedFundiOrders, activeFundiOrders, completeFundiOrders, reviewFundiOrders, adminOrders, quotedAdminOrders, activeAdminOrders, completeAdminOrders, reviewAdminOrders;
  if (userRole === 'customer') {
    customerOrders = orders.filter(
      (order: { customer: any }) => {
        return order.customer.email === email;
      }
    );

    quotedCustomerOrders = customerOrders.filter(
      (quotation: {
        status: {
          paymentStatus: any;
          shipmentStatus: any;
        }
        metadata: {
          hardware: any;
          professional: any;
          contractor: any;
          fundi: any,
        }
      }) => {
        return (quotation.metadata?.fundi || quotation.metadata?.hardware || quotation.metadata?.professional || quotation.metadata?.contractor) && (quotation.metadata?.fundi?.shippingFee == undefined || quotation.metadata?.hardware?.shippingFee == undefined || quotation.metadata?.professional?.shippingFee == undefined || quotation.metadata?.contractor?.shippingFee == undefined) && quotation.status.paymentStatus !== 'paid' && quotation.status.shipmentStatus !== 'delivered';
      }
    );

    activeCustomerOrders = customerOrders.filter(
      (quotation: {
        status: {
          paymentStatus: any;
          shipmentStatus: any;
        }
        metadata: {
          hardware: any;
          professional: any;
          contractor: any;
          fundi: any,
        }
      }) => {
        return (quotation.metadata?.fundi || quotation.metadata?.hardware || quotation.metadata?.professional || quotation.metadata?.contractor) && (quotation.metadata?.fundi?.shippingFee != undefined || quotation.metadata?.hardware?.shippingFee != undefined || quotation.metadata?.professional?.shippingFee != undefined || quotation.metadata?.contractor?.shippingFee != undefined) && quotation.status.paymentStatus === 'paid' && quotation.status.shipmentStatus !== 'delivered';
      }
    );

    completeCustomerOrders = customerOrders.filter(
      (quotation: {
        status: {
          paymentStatus: any;
          shipmentStatus: any;
        }
        metadata: {
          hardware: any;
          professional: any;
          contractor: any;
          fundi: any,
        }
      }) => {
        return (quotation.metadata?.fundi || quotation.metadata?.hardware || quotation.metadata?.professional || quotation.metadata?.contractor) && (quotation.metadata?.fundi?.shippingFee != undefined || quotation.metadata?.hardware?.shippingFee != undefined || quotation.metadata?.professional?.shippingFee != undefined || quotation.metadata?.contractor?.shippingFee != undefined) && quotation.status.paymentStatus === 'paid' && quotation.status.shipmentStatus === 'delivered';
      }
    );

    reviewCustomerOrders = customerOrders.filter(
      (quotation: {
        status: {
          paymentStatus: any;
          shipmentStatus: any;
        }
        metadata: {
          hardware: any;
          professional: any;
          contractor: any;
          fundi: any,
        }
      }) => {
        return (quotation.metadata?.fundi || quotation.metadata?.hardware || quotation.metadata?.professional || quotation.metadata?.contractor) && (quotation.metadata?.fundi?.shippingFee != undefined || quotation.metadata?.hardware?.shippingFee != undefined || quotation.metadata?.professional?.shippingFee != undefined || quotation.metadata?.contractor?.shippingFee != undefined) && quotation.status.paymentStatus === 'paid' && quotation.status.shipmentStatus === 'delivered';
      }
    );
  } else if (userRole === 'contractor') {

    contractorOrders = orders.filter(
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

    quotedContractorOrders = contractorOrders.filter(
      (quotation: {
        metadata: {
          contractor: any,
        }
      }) => {
        return quotation.metadata?.contractor && (quotation.metadata?.contractor.id === assetId || quotation.metadata?.contractor.aid === assetId) && quotation.metadata?.contractor?.shippingFee != undefined;
      }
    );

    activeContractorOrders = contractorOrders.filter(
      (quotation: {
        status: {
          shipmentStatus: string;
          paymentStatus: string;
        },
        metadata: {
          contractor: any,
        }
      }) => {
        return quotation.metadata?.contractor && (quotation.metadata?.contractor.id === assetId || quotation.metadata?.contractor.aid === assetId) && quotation.metadata?.contractor?.shippingFee != undefined && quotation.status.paymentStatus === "paid" && quotation.status.shipmentStatus !== "delivered";
      }
    );

    completeContractorOrders = contractorOrders.filter(
      (quotation: {
        status: {
          shipmentStatus: string;
          paymentStatus: string;
        }
        metadata: {
          contractor: any,
        }
      }) => {
        return quotation.metadata?.contractor && (quotation.metadata?.contractor.id === assetId || quotation.metadata?.contractor.aid === assetId) && quotation.metadata?.contractor.shippingFee != undefined && quotation.status.paymentStatus === "paid" && quotation.status.shipmentStatus === "delivered";
      }
    );

    reviewContractorOrders = contractorOrders.filter(
      (quotation: {
        status: {
          shipmentStatus: string;
          paymentStatus: string;
        }
        metadata: {
          contractor: any,
        }
      }) => {
        return quotation.metadata?.contractor && (quotation.metadata?.contractor.id === assetId || quotation.metadata?.contractor.aid === assetId) && quotation.metadata?.contractor.shippingFee != undefined && quotation.status.paymentStatus === "paid" && quotation.status.shipmentStatus === "delivered";
      }
    );
  } else if (userRole === 'hardware') {
    
    hardwareOrders = orders.filter(
      (quotation: {
        category: string;
      }) => {
        return quotation?.category === 'hardware';
      }
    );
    
    hardwareOrders = orders.filter(
      (quotation: {
        metadata: {
          selectedServiceProvider: undefined; serviceProviders: {
            serviceProvider: {
              status: string; serviceProviderIds: string, serviceProviderAssetIds: string, serviceProviderEmails: string
            }
          }[]
        }
      }) => {
        return quotation.metadata?.serviceProviders.some(
          (provider) => ((provider.serviceProvider.serviceProviderIds === assetId || provider.serviceProvider.serviceProviderAssetIds === assetId || provider.serviceProvider.serviceProviderEmails === email)
          && provider.serviceProvider.status === "assigned"
        )
        ) && quotation.metadata?.selectedServiceProvider === undefined || null;
      }
    );
    
    quotedHardwareOrders = orders.filter(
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
          (provider) => (provider.serviceProvider.status === "quoted" 
            // && typeof provider.serviceProvider?.shippingFee === 'number' && !isNaN(provider.serviceProvider?.shippingFee)
          )
            && provider.serviceProvider.serviceProviderIds === assetId || provider.serviceProvider.serviceProviderAssetIds === assetId
        )
      }
    );
    console.log(hardwareOrders, 'hardwareOrders');
    console.log(quotedHardwareOrders, 'qhardwareOrders');
    activeHardwareOrders = hardwareOrders.filter(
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

    completeHardwareOrders = hardwareOrders.filter(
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

    reviewHardwareOrders = hardwareOrders.filter(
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
  } else if (userRole === 'professional') {

    professionalOrders = orders.filter(
      (quotation: {
        metadata: {
          professional: any
        }
      }) => {
        return quotation.metadata?.professional && (quotation.metadata?.professional.id === assetId || quotation.metadata?.professional.aid === assetId) && quotation.metadata?.professional?.shippingFee == undefined;
      }
    );

    quotedProfessionalOrders = professionalOrders.filter(
      (quotation: {
        metadata: {
          professional: any,
        }
      }) => {
        return quotation.metadata?.professional && (quotation.metadata?.professional.id === assetId || quotation.metadata?.professional.aid === assetId) && quotation.metadata?.professional?.shippingFee != undefined;
      }
    );

    activeProfessionalOrders = professionalOrders.filter(
      (quotation: {
        status: {
          shipmentStatus: string;
          paymentStatus: string;
        },
        metadata: {
          professional: any,
        }
      }) => {
        return quotation.metadata?.professional && (quotation.metadata?.professional.id === assetId || quotation.metadata?.professional.aid === assetId) && quotation.metadata?.professional.shippingFee != undefined && quotation.status.paymentStatus === "paid" && quotation.status.shipmentStatus !== "delivered";
      }
    );

    completeProfessionalOrders = professionalOrders.filter(
      (quotation: {
        status: {
          shipmentStatus: string;
          paymentStatus: string;
        }
        metadata: {
          professional: any,
        }
      }) => {
        return quotation.metadata?.professional && (quotation.metadata?.professional.id === assetId || quotation.metadata?.professional.aid === assetId) && quotation.metadata?.professional.shippingFee != undefined && quotation.status.paymentStatus === "paid" && quotation.status.shipmentStatus === "delivered";
      }
    );

    reviewProfessionalOrders = professionalOrders.filter(
      (quotation: {
        status: {
          shipmentStatus: string;
          paymentStatus: string;
        }
        metadata: {
          professional: any,
        }
      }) => {
        return quotation.metadata?.professional && (quotation.metadata?.professional.id === assetId || quotation.metadata?.professional.aid === assetId) && quotation.metadata?.professional.shippingFee != undefined && quotation.status.paymentStatus === "paid" && quotation.status.shipmentStatus === "delivered";
      }
    );
  } else if (userRole === 'fundi') {

    fundiOrders = orders.filter(
      (quotation: {
        metadata: {
          fundi: any
        }
      }) => {
        return quotation.metadata?.fundi && (quotation.metadata?.fundi.id === assetId || quotation.metadata?.fundi.aid === assetId) && quotation.metadata?.fundi.shippingFee == undefined;
      }
    );

    quotedFundiOrders = fundiOrders.filter(
      (quotation: {
        metadata: {
          fundi: any,
        }
      }) => {
        return quotation.metadata?.fundi && (quotation.metadata?.fundi.id === assetId || quotation.metadata?.fundi?.aid === assetId) && quotation.metadata?.fundi?.shippingFee != undefined;
      }
    );

    activeFundiOrders = fundiOrders.filter(
      (quotation: {
        status: {
          shipmentStatus: string;
          paymentStatus: string;
        },
        metadata: {
          fundi: any,
        }
      }) => {
        return quotation.metadata?.fundi && (quotation.metadata?.fundi.id === assetId || quotation.metadata?.fundi?.aid === assetId) && quotation.metadata?.fundi?.shippingFee != undefined && quotation.status.paymentStatus === "paid" && quotation.status.shipmentStatus !== "delivered";
      }
    );

    completeFundiOrders = fundiOrders.filter(
      (quotation: {
        status: {
          shipmentStatus: string;
          paymentStatus: string;
        }
        metadata: {
          fundi: any,
        }
      }) => {
        return quotation.metadata?.fundi && (quotation.metadata?.fundi.id === assetId || quotation.metadata?.fundi?.aid === assetId) && quotation.metadata?.fundi?.shippingFee != undefined && quotation.status.paymentStatus === "paid" && quotation.status.shipmentStatus === "delivered";
      }
    );

    reviewFundiOrders = fundiOrders.filter(
      (quotation: {
        status: {
          shipmentStatus: string;
          paymentStatus: string;
        }
        metadata: {
          fundi: any,
        }
      }) => {
        return quotation.metadata?.fundi && (quotation.metadata?.fundi.id === assetId || quotation.metadata?.fundi?.aid === assetId) && quotation.metadata?.fundi?.shippingFee != undefined && quotation.status.paymentStatus === "paid" && quotation.status.shipmentStatus === "delivered";
      }
    );
  } else if (userRole === 'admin') {

    adminOrders = orders.filter(
      (quotation: {
        metadata: {
          hardware: any;
          professional: any;
          contractor: any;
          fundi: any,
        }
      }) => {
        return quotation.metadata?.fundi === undefined && quotation.metadata?.hardware === undefined && quotation.metadata?.professional === undefined && quotation.metadata?.contractor === undefined;
      }
    );

    quotedAdminOrders = orders.filter(
      (quotation: {
        status: any; metadata: {
          selectedServiceProvider: boolean; serviceProviders: {
            serviceProvider: {
              status: string; serviceProviderIds: string, serviceProviderAssetIds: string
            }
          }[]
        }
      }) => {
        return Array.isArray(quotation.metadata?.serviceProviders) && quotation.metadata?.serviceProviders.some(
          (provider) => (provider.serviceProvider.status === "quoted" || provider.serviceProvider.status === "assigned")
        ) && typeof quotation.metadata?.selectedServiceProvider != 'number';
      }
    );

    activeAdminOrders = orders.filter(
      (quotation: {
        status: any; metadata: {
          selectedServiceProvider: boolean; serviceProviders: {
            serviceProvider: {
              status: string; serviceProviderIds: string, serviceProviderAssetIds: string
            }
          }[]
        }
      }) => {
        return Array.isArray(quotation.metadata?.serviceProviders) && quotation.metadata?.serviceProviders.some(
          (provider) => (provider.serviceProvider.status === "won bid" || provider.serviceProvider.status === "lost bid")
        ) && typeof quotation.metadata?.selectedServiceProvider === 'number' && quotation.status.shipmentStatus != 'delivered';
      }
    );

    completeAdminOrders = orders.filter(
      (order: { status: any }) => {
        return order.status.shipmentStatus === 'delivered' && order.status.paymentStatus === 'paid';
      }
    );

    reviewAdminOrders = orders.filter(
      (order: { status: any }) => {
        return order.status.shipmentStatus === 'delivered' && order.status.paymentStatus === 'paid';
      }
    );
  }


 const title = userRole === 'admin' ? 'All Orders' : 'My Orders';



  useEffect(() => {
    if (userRole === 'customer') {
      setData(prev => {
        return prev.map(item => {
          switch (item.name) {
            case 'Requests':
              return { ...item, total: customerOrders.length, link: routes.customers.orders };
            case 'Quotations':
              return { ...item, total: quotedCustomerOrders.length, link: routes.customers.quotedOrders };
            case 'Active':
              return { ...item, total: activeCustomerOrders.length, link: routes.customers.activeOrders };
            case 'Complete':
              return { ...item, total: completeCustomerOrders.length, link: routes.customers.completeOrders };
            case 'Reviews':
              return { ...item, total: reviewCustomerOrders.length, link: routes.customers.reviews };
            default:
              return item;
          }
        });
      })
    } else if (userRole === 'contractor') {
      setData(prev => {
        return prev.map(item => {
          switch (item.name) {
            case 'Requests':
              return { ...item, total: contractorOrders.length, link: routes.serviceProvider.contractor.orders };
            case 'Quotations':
              return { ...item, total: quotedContractorOrders.length, link: routes.serviceProvider.contractor.quotedOrders };
            case 'Active':
              return { ...item, total: activeContractorOrders.length, link: routes.serviceProvider.contractor.activeOrders };
            case 'Complete':
              return { ...item, total: completeContractorOrders.length, link: routes.serviceProvider.contractor.completeOrders };
            case 'Reviews':
              return { ...item, total: reviewContractorOrders.length, link: routes.serviceProvider.contractor.reviewedOrders };
            default:
              return item;
          }
        });
      })
    } else if (userRole === 'hardware') {
      setData(prev => {
        return prev.map(item => {
          switch (item.name) {
            case 'Requests':
              return { ...item, total: hardwareOrders.length, link: routes.hardwares.orders };
            case 'Quotations':
              return { ...item, total: quotedHardwareOrders.length, link: routes.hardwares.quotedOrders };
            case 'Active':
              return { ...item, total: activeHardwareOrders.length, link: routes.hardwares.activeOrders };
            case 'Complete':
              return { ...item, total: completeHardwareOrders.length, link: routes.hardwares.completeOrders };
            case 'Reviews':
              return { ...item, total: reviewHardwareOrders.length, link: routes.hardwares.reviewedOrders };
            default:
              return item;
          }
        });
      })
    } else if (userRole === 'professional') {
      setData(prev => {
        return prev.map(item => {
          switch (item.name) {
            case 'Requests':
              return { ...item, total: professionalOrders.length, link: routes.serviceProvider.professional.orders };
            case 'Quotations':
              return { ...item, total: quotedProfessionalOrders.length, link: routes.serviceProvider.professional.quotedOrders };
            case 'Active':
              return { ...item, total: activeProfessionalOrders.length, link: routes.serviceProvider.professional.activeOrders };
            case 'Complete':
              return { ...item, total: completeProfessionalOrders.length, link: routes.serviceProvider.professional.completeOrders };
            case 'Reviews':
              return { ...item, total: reviewProfessionalOrders.length, link: routes.serviceProvider.professional.reviewedOrders };
            default:
              return item;
          }
        });
      })
    } else if (userRole === 'fundi') {
      setData(prev => {
        return prev.map(item => {
          switch (item.name) {
            case 'Requests':
              return { ...item, total: fundiOrders.length, link: routes.serviceProvider.fundi.orders };
            case 'Quotations':
              return { ...item, total: quotedFundiOrders.length, link: routes.serviceProvider.fundi.quotedOrders };
            case 'Active':
              return { ...item, total: activeFundiOrders.length, link: routes.serviceProvider.fundi.activeOrders };
            case 'Complete':
              return { ...item, total: completeFundiOrders.length, link: routes.serviceProvider.fundi.completeOrders };
            case 'Reviews':
              return { ...item, total: reviewFundiOrders.length, link: routes.serviceProvider.fundi.reviewedOrders };
            default:
              return item;
          }
        });
      })
    } else if (userRole === 'admin') {
      setData(prev => {
        return prev.map(item => {
          switch (item.name) {
            case 'Requests':
              return { ...item, total: adminOrders.length };
            case 'Quotations':
              return { ...item, total: quotedAdminOrders.length };
            case 'Active':
              return { ...item, total: activeAdminOrders.length };
            case 'Complete':
              return { ...item, total: completeAdminOrders.length };
            case 'Reviews':
              return { ...item, total: reviewAdminOrders.length };
            default:
              return item;
          }
        });
      })
    }
  }, [orders]);

  const handleBarClick = (data: { link: any }) => {
    const { link } = data;
    console.log(link, 'link');
    if (link) {
      router.push(link);
    }
  };

  return (
    <WidgetCard
      title={title}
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
