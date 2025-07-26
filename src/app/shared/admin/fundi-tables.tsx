'use client';

import AllFundisTable from '@/app/shared/admin/dashboard/tables/all-fundis-table';
import FundisTable from '@/app/shared/admin/dashboard/tables/fundi';
import { Tab } from 'rizzui';

import Link from 'next/link';
import UnverifiedFundisTable from './dashboard/tables/unverifies-fundis';
import VerifiedFundisTable from './dashboard/tables/verified-fundis';

interface PageProps {
  fundis: any;
}

export default function FundiTables({ fundis }: PageProps) {
  const allfundis = fundis.results.filter(
    (item: { metadata: { role: string; assetId?: string } }) =>
      item.metadata.role === 'fundi'
  );

  const profiledFundis = fundis.results.filter(
    (item: {
      metadata: {
        profileCreated: boolean;
        role: string;
        assetId?: string;
      };
    }) => item.metadata.profileCreated === true
  );

  const unverifiedFundis = fundis.results.filter(
    (item: {
      metadata: {
        approvalStatus: string;
        role: string;
        assetId?: string;
      };
    }) =>
      (item.metadata.role === 'fundi' && !item.metadata.assetId) ||
      (item.metadata.assetId && item.metadata.approvalStatus === 'pending')
  );

  const verified = profiledFundis.filter(
    (item: {
      metadata: {
        approvalStatus: string;
        role: string;
        assetId?: string;
      };
    }) =>
      item.metadata.role === 'fundi' &&
      item.metadata.assetId &&
      item.metadata.approvalStatus === 'approved'
  );
  const allFundis =
    allfundis?.map((item: any, index: number) => {
      return {
        no: index + 1,
        id: item.id || '',
        spId: item.metadata?.idNo || '',
        date: item.metadata?.date || '',
        firstName: item.firstname || '',
        lastName: item.lastname || '',
        email: item.email || '',
        phone: item.metadata?.phone || '', // Add fallback
        category: item.metadata.category || '', // Static value
        skill: item.metadata?.skill || 'N/A',
        level: item.metadata?.level || 'N/A',
        county: item.metadata?.county || '',
        subCounty: item.metadata?.subCounty || '',
        status: item.metadata?.profileCreated ? 'Complete' : 'Not Created',
      };
    }) || [];

  const fundilist =
    unverifiedFundis?.map((item: any, index: number) => {
      return {
        no: index + 1,
        id: item.id || '',
        spId: item.metadata?.idNo || '',
        date: item.metadata?.date || '',
        firstName: item.firstname || '',
        lastName: item.lastname || '',
        phone: item.metadata?.phone || '', // Add fallback
        category: item.metadata.category || '',
        skill: item.metadata?.skill || '',
        level: item.metadata?.level || 'N/A',
        email: item.email || '',
        county: item.metadata?.county || '',
        subCounty: item.metadata?.subCounty || '',
        status: item.metadata?.profileCreated ? 'Complete' : 'Not Created',
      };
    }) || [];

  const verifiedFundis =
    verified?.map((item: any, index: number) => {
      return {
        no: index + 1,
        id: item.id || '',
        spId: item.metadata?.idNo || '',
        date: item.metadata?.date || '',
        firstName: item.firstname || '',
        lastName: item.lastname || '',
        phone: item.metadata?.phone || '',
        email: item.email || '',
        category: item.metadata.category || '',
        skill: item.metadata?.skill || '',
        level: item.metadata?.level || '',
        county: item.metadata?.county || '',
        subCounty: item.metadata?.subCounty || '',
        status: item.metadata?.profileCreated ? 'Complete' : 'Not Created',
      };
    }) || [];

  return (
    <div className="@container">
      <div className="mb-6 flex flex-col @lg:flex-row @lg:justify-end">
        <Link
          // href={routes.admin.createFundiProfile}
          href={''}
          className="mt-4 w-full @lg:mt-0 @lg:w-auto"
        >
          {/* <Button as="span" className="w-full @lg:w-auto">
            <PiPlusBold className="me-1.5 h-[17px] w-[17px]" />
            Add Fundi
          </Button> */}
        </Link>
      </div>
      <Tab>
        <Tab.List>
          <Tab.ListItem>All Fundis</Tab.ListItem>
          <Tab.ListItem>Unverified Fundis</Tab.ListItem>
          <Tab.ListItem>Verified Fundis</Tab.ListItem>
        </Tab.List>
        <Tab.Panels>
          <Tab.Panel>
            <div className="grid grid-cols-1 gap-6 @4xl:grid-cols-2 @7xl:grid-cols-12 3xl:gap-8">
              <AllFundisTable
                className="relative  @4xl:col-span-2 @7xl:col-span-12"
                fundis={allFundis}
              />
            </div>
          </Tab.Panel>
          <Tab.Panel>
            <div className="grid grid-cols-1 gap-6 @4xl:grid-cols-2 @7xl:grid-cols-12 3xl:gap-8">
              <UnverifiedFundisTable
                className="relative  @4xl:col-span-2 @7xl:col-span-12"
                fundis={fundilist}
              />
            </div>
          </Tab.Panel>
          <Tab.Panel>
            <div className="grid grid-cols-1 gap-6 @4xl:grid-cols-2 @7xl:grid-cols-12 3xl:gap-8">
              <VerifiedFundisTable
                className="relative  @4xl:col-span-2 @7xl:col-span-12"
                fundis={verifiedFundis}
              />
            </div>
          </Tab.Panel>
        </Tab.Panels>
      </Tab>
    </div>
  );
}
