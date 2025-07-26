'use client';

import WelcomeBanner from '@/components/banners/welcome';
import JobSlider from '../cards/job-slider';
import Notifications from '../cards/messages';
import UsersTraction from '../cards/users-traction';
import AdminCards from './admin-cards';
import SummaryWidget from './summary';
import Image from 'next/image';
import Japageologo from '@public/Japageologo.png';
import { useSession } from 'next-auth/react';
import OrdersSlider from '../../service-provider/dashboard/orders-slider';
import axios from 'axios';
import { SHOP_APP_URL } from '@/lib/axios';
import AdminOrdersSlider from '../../service-provider/dashboard/admin-orders-slider';
import OrdersView from './ordersview';

export default function RequisitionDetails() {
  const { data: session } = useSession();
  const userRole = session?.user.metadata.role;
  const userName = session?.user.firstname;

  return (
    <div className="@container">
      <WelcomeBanner
        title={
          <>
            {userRole.toUpperCase()} DASHBOARD
            {/* <HandWaveIcon className="inline-flex h-8 w-8" /> */}
          </>
        }
        description={`Hello ${userName}! Discover all the amazing features JaGedo offers..`}
        media={
          <div className="absolute -bottom-8 end-4 flex hidden h-full w-[300px] items-center justify-center @2xl:block lg:w-[320px] 2xl:-bottom-7 2xl:w-[330px]">
            <div className="relative">
              <Image
                src={Japageologo}
                alt="Welcome shop image form freepik"
                className="dark:brightness-95 dark:drop-shadow-md"
              />
            </div>
          </div>
        }
        contentClassName="@2xl:max-w-[calc(100%-340px)]"
        className="border border-muted bg-gray-0 pb-4 @4xl:col-span-2 @7xl:col-span-8 dark:bg-gray-100/30 lg:pb-4"
      />
      <div className="grid grid-cols-2 gap-2 @4xl:grid-cols-2 3xl:gap-8">
        <AdminCards className=" border-none py-5 @2xl:grid-cols-3  @3xl:gap-6 @4xl:col-span-2 @4xl:grid-cols-12 @4xl:grid-cols-4" />
        <JobSlider className="h-[320px] @sm:h-[320px]  @7xl:col-span-4 @7xl:col-start-auto @7xl:row-start-auto" />

        <OrdersView />

        {/* <TractionCard className="h-[300px] @sm:h-[320px] @4xl:col-start-2  @7xl:col-span-4 @7xl:col-start-auto @7xl:row-start-auto" /> */}
        <Notifications className="h-[320px] @sm:h-[320px] @7xl:col-span-4 @7xl:col-start-auto @7xl:row-start-auto" />
        <UsersTraction className="h-[300px] @sm:h-[320px] @7xl:col-span-4 @7xl:col-start-auto @7xl:row-start-auto" />
        <SummaryWidget className='@7xl:col-span-4 @7xl:col-start-auto @7xl:row-start-auto' />
      </div>
    </div>
  );
}
