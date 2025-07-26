'use client';

import { usePathname } from 'next/navigation';
import React, { Dispatch, SetStateAction } from 'react';
import { PiXBold } from 'react-icons/pi';
import { Tab } from 'rizzui';
import FirstTable from '../first-table';
import SecondTable from '../second-table';
import ViewFirstTable from './view-first-table';
import ViewSecondTable from './view-second-table';
import ViewSubmissions from './view-submissions';
import ViewThirdTable from './view-third-table';
import { useSession } from 'next-auth/react';
import AdminViewFirstTable from './firsttable-admin-quotation';

type Props = {
  setModalState?: Dispatch<SetStateAction<boolean>>;
  quotationDetails: any;
};

export default function CustomerViewProfessionalQuotation({
  setModalState,
  quotationDetails,
}: Props) {
  const pathname = usePathname();
  const quotationView = pathname.includes('quotations');
  let customClassName = 'mx-4 lg:mx-8 pb-4';
  if (quotationView) {
    customClassName = '';
  }

  const { data: session } = useSession()

  const userRole = session?.user.metadata.role
  const professionalFees = quotationDetails?.metadata?.firstTable || [];
  const otherFees = quotationDetails?.metadata?.secondTable || [];
  const paymentBreakDown = quotationDetails?.metadata?.thirdTable || [];
  let submissions = quotationDetails?.metadata?.fourthTable || [];

  let attachments = quotationDetails?.metadata?.attachmentsTable || [];

  sessionStorage.setItem('quotationDetails', JSON.stringify(quotationDetails));

  // Retrieve the stored string from sessionStorage
  const storedQuotationDetails = sessionStorage.getItem('quotationDetails');

  // Check if storedQuotationDetails is not null before parsing
  if (storedQuotationDetails) {
    const parsedQuotationDetails = JSON.parse(storedQuotationDetails);
  } else {
    // console.log('No quotation details found in session storage');
  }
  return (
    <>
      <div className="pb-4">
        {setModalState && (
          <div className="flex justify-between border-b border-muted px-4 py-5 md:py-5 lg:px-8">
            <h4 className="text-xl">Quotation Preview</h4>
            <PiXBold
              className="h-6 w-6 cursor-pointer"
              onClick={() => setModalState(false)}
            />
          </div>
        )}

        <div className={customClassName}>
          <Tab>
            <Tab.List>
              <Tab.ListItem>Professional Fees</Tab.ListItem>
              <Tab.ListItem>Other Expenses</Tab.ListItem>
              <Tab.ListItem>Payment Breakdown</Tab.ListItem>
              <Tab.ListItem>Submissions</Tab.ListItem>
              {/* <Tab.ListItem>Bill Summary</Tab.ListItem>
                        <Tab.ListItem>Submissions</Tab.ListItem> */}
            </Tab.List>

            <Tab.Panels>
              <Tab.Panel>
                {/* <FirstTable viewQuotation={true} /> */}
                {userRole === 'customer' ?
                  <ViewFirstTable professionalFees={professionalFees} /> :
                  <AdminViewFirstTable professionalFees={professionalFees} />
                }
              </Tab.Panel>
              <Tab.Panel>
                <ViewSecondTable
                  otherFees={otherFees}
                  firstTable={professionalFees}
                />
              </Tab.Panel>
              <Tab.Panel>
                <ViewThirdTable paymentBreakDown={paymentBreakDown} />
              </Tab.Panel>
              <Tab.Panel>
                <ViewSubmissions
                  submissions={submissions}
                  attachments={attachments}
                />
              </Tab.Panel>
            </Tab.Panels>
          </Tab>
        </div>
      </div>
    </>
  );
}
