'use client';

import SpType from './spType';
import WalletCard from './wallet';
import JobSlider from '../../customers/requisitions/cards/job-slider';
import RequisitionAlerts from './requisition-alerts';
import InvoiceList from './review-slider';
import Image from 'next/image';
import walletImage from '../../../../../public/wallets.png';
import WelcomeBanner from '@/components/banners/welcome';
import { useSession } from 'next-auth/react';
import Japageologo from '@public/Japageologo.png';
import OrdersView from '../../admin/dashboard/ordersview';

export default function CustomerDashboard() {
  // // Wallet data
  // const balance = 'KSH 1,234.56';

  // // Pending invoice data
  // const invoiceId = 'INV123456';
  // const amount = 1234.56;
  // const dueDate = '2024-06-25'
  const { data: session } = useSession();
  const userRole = session?.user.metadata.role;
  const userType = session?.user.metadata.type;

  const userName =
    userType === 'individual'
      ? session?.user.firstname
      : session?.user.metadata.organizationName;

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
      <div className="grid grid-cols-2 gap-6 @4xl:grid-cols-2 @7xl:grid-cols-2 3xl:gap-8">
        <SpType className="py-5 @2xl:grid-cols-3 @3xl:gap-6 @4xl:col-span-2 @4xl:grid-cols-4 @7xl:col-span-8" />
        <JobSlider />
        <OrdersView />
        <RequisitionAlerts />
      </div>
      {/* <div className="grid grid-cols-1 gap-6 pt-10 @4xl:grid-cols-2 @7xl:grid-cols-12 3xl:gap-8">
        <WalletCard
          balance="232,000.00"
          image={walletImage} // Pass the imported image
        />
        <InvoiceList />
      </div> */}
    </div>
  );
}
