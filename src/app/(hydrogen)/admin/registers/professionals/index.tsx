'use client';

import AllFundisTable from '@/app/shared/admin/dashboard/tables/all-fundis-table';
import FundisTable from '@/app/shared/admin/dashboard/tables/fundi';
import { routes } from '@/config/routes';
import { metaObject } from '@/config/site.config';
import apiRequest from '@/lib/apiService';
import { Tab } from 'rizzui';

import Link from 'next/link';
import { PiPlusBold } from 'react-icons/pi';
import { Button } from 'rizzui';
import AllProfessionalsTable from '@/app/shared/admin/dashboard/tables/all-pros-table';
import UnverifiedProfessionalsTable from '@/app/shared/admin/dashboard/tables/unverified-pros';

interface PageProps {
  pros: any;
}

export default function AllProfessionalTables({ pros }: PageProps) {
  const professionals = pros.results.filter(
    (item: { metadata: { role: string; assetId?: string } }) =>
      item.metadata.role === 'professional'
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

  const unverifiedPros = professionals.filter(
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
      item.metadata.role === 'professional' &&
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
      level: item.metadata?.level || 'N/A',
      email: item.email || '',
      category: item.metadata?.category || '', // Static value
      profession: item.metadata?.profession || '',
      county: item.metadata?.county || '',
      subCounty: item.metadata?.subCounty || '',
      status: item.metadata?.profileCreated ? 'Complete' : 'Not Created',
    }));

  const allProfessionals = mapProfessionals(professionals);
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
          <Tab.ListItem>All Professionals</Tab.ListItem>
          <Tab.ListItem>Unverified Professionals</Tab.ListItem>
          <Tab.ListItem>Verified Professionals</Tab.ListItem>
        </Tab.List>
        <Tab.Panels>
          <Tab.Panel>
            <div className="grid grid-cols-1 gap-6 @4xl:grid-cols-2 @7xl:grid-cols-12 3xl:gap-8">
              <AllProfessionalsTable
                className="relative  @4xl:col-span-2 @7xl:col-span-12"
                fundis={allProfessionals}
                title={'Professionals'}
              />
            </div>
          </Tab.Panel>
          <Tab.Panel>
            <div className="grid grid-cols-1 gap-6 @4xl:grid-cols-2 @7xl:grid-cols-12 3xl:gap-8">
              <UnverifiedProfessionalsTable
                className="relative  @4xl:col-span-2 @7xl:col-span-12"
                fundis={unverified}
                title={'Professionals'}
              />
            </div>
          </Tab.Panel>

          <Tab.Panel>
            <div className="grid grid-cols-1 gap-6 @4xl:grid-cols-2 @7xl:grid-cols-12 3xl:gap-8">
              <UnverifiedProfessionalsTable
                className="relative  @4xl:col-span-2 @7xl:col-span-12"
                fundis={verified}
                title={'Professionals'}
              />
            </div>
          </Tab.Panel>
        </Tab.Panels>
      </Tab>
    </div>
  );
}
