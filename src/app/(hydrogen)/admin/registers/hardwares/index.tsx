'use client';

import { Tab } from 'rizzui';
import Link from 'next/link';
import AllProfessionalsTable from '@/app/shared/admin/dashboard/tables/all-pros-table';
import UnverifiedProfessionalsTable from '@/app/shared/admin/dashboard/tables/unverified-pros';
import AllHardwaresTable from '@/app/shared/admin/dashboard/tables/all-hardwares-table';

interface PageProps {
  pros: any;
}

export default function AllProfessionalTables({ pros }: PageProps) {
  const hardwareAccounts = pros.results.filter(
    (item: {
      description: string;
      metadata: { role: string; assetId?: string };
    }) => item.metadata.role === 'hardware' && item.description === 'hardware'
  );

  const profiledUsers = pros.results.filter(
    (item: {
      metadata: {
        profileCreated: boolean;
        role: string;
        assetId?: string;
      };
    }) => item.metadata.profileCreated === true
  );

  const unverifiedPros = hardwareAccounts.filter(
    (item: {
      metadata: {
        approvalStatus: string;
        role: string;
        assetId?: string;
      };
    }) =>
      !item.metadata.assetId ||
      (item.metadata.assetId && item.metadata.approvalStatus === 'pending')
  );

  const verifiedPros = profiledUsers.filter(
    (item: {
      metadata: {
        approvalStatus: string;
        role: string;
        assetId?: string;
      };
    }) =>
      item.metadata.role === 'hardware' &&
      item.metadata.assetId &&
      item.metadata.approvalStatus === 'approved'
  );

  const mapProfessionals = (pros: any[] = []) =>
    pros.map((item: any, index: number) => ({
      no: index + 1,
      spId: item.metadata?.idNo || '',
      id: item.id || '',
      date: item.createdDate || '',
      firstName: item.firstname || '',
      lastName: item.lastname || '',
      phone: item.metadata?.phone || '',
      email: item.email || '',
      category: item.metadata?.category || '', // Static value
      profession: item.metadata?.profession || '',
      county: item.metadata?.county || '',
      subCounty: item.metadata?.subCounty || '',
      status: item.metadata?.profileCreated ? 'Complete' : 'Not Created',
    }));

  const allProfessionals = mapProfessionals(hardwareAccounts);
  const unverified = mapProfessionals(unverifiedPros);
  const verified = mapProfessionals(verifiedPros);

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
          <Tab.ListItem>All Hardware Accounts</Tab.ListItem>
          <Tab.ListItem>Unverified Hardware Accounts</Tab.ListItem>
          <Tab.ListItem>Verified Hardware Accounts</Tab.ListItem>
        </Tab.List>
        <Tab.Panels>
          <Tab.Panel>
            <div className="grid grid-cols-1 gap-6 @4xl:grid-cols-2 @7xl:grid-cols-12 3xl:gap-8">
              <AllHardwaresTable
                className="relative  @4xl:col-span-2 @7xl:col-span-12"
                fundis={allProfessionals}
                title={'Hardwares'}
              />
            </div>
          </Tab.Panel>
          <Tab.Panel>
            <div className="grid grid-cols-1 gap-6 @4xl:grid-cols-2 @7xl:grid-cols-12 3xl:gap-8">
              <AllHardwaresTable
                className="relative  @4xl:col-span-2 @7xl:col-span-12"
                fundis={unverified}
                title={'Hardwares'}
              />
            </div>
          </Tab.Panel>

          <Tab.Panel>
            <div className="grid grid-cols-1 gap-6 @4xl:grid-cols-2 @7xl:grid-cols-12 3xl:gap-8">
              <AllHardwaresTable
                className="relative  @4xl:col-span-2 @7xl:col-span-12"
                fundis={verified}
                title={'Hardwares'}
              />
            </div>
          </Tab.Panel>
        </Tab.Panels>
      </Tab>
    </div>
  );
}
