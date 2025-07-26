'use client';

import { Tab } from 'rizzui';

import Link from 'next/link';
import UnverifiedContractorsTable from '@/app/shared/admin/dashboard/tables/unverified -contractors';
import AllContractorsTable from '@/app/shared/admin/dashboard/tables/all-contractors';

interface PageProps {
  pros: any;
}

export default function AllContractorsTables({ pros }: PageProps) {
  const profiledUsers = pros.results.filter(
    (item: {
      metadata: {
        profileCreated: boolean;
        role: string;
        assetId?: string;
      };
    }) => item.metadata.profileCreated === true
  );

  const contractors = pros.results.filter(
    (item: { metadata: { role: string; assetId?: string } }) =>
      item.metadata.role === 'contractor'
  );

  const unverifiedContractors = contractors.filter(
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

  const verifiedContractors = profiledUsers.filter(
    (item: {
      metadata: {
        approvalStatus: string;
        role: string;
        assetId?: string;
      };
    }) =>
      item.metadata.role === 'contractor' &&
      item.metadata.assetId &&
      item.metadata.approvalStatus === 'approved'
  );

  const filteredverifiedWater = verifiedContractors.filter(
    (obj: { metadata: { categoriesTable: any[] } }) =>
      obj.metadata.categoriesTable?.some(
        (category) => category.category === 'water'
      )
  );

  const filteredverifiedMechanical = verifiedContractors.filter(
    (obj: { metadata: { categoriesTable: any[] } }) =>
      obj.metadata.categoriesTable?.some(
        (category) => category.category === 'mechanical'
      )
  );
  const filteredverifiedRoads = verifiedContractors.filter(
    (obj: { metadata: { categoriesTable: any[] } }) =>
      obj.metadata.categoriesTable?.some(
        (category) => category.category === 'roads and other civil works'
      )
  );
  const filteredverifiedBuilding = verifiedContractors.filter(
    (obj: { metadata: { categoriesTable: any[] } }) =>
      obj.metadata.categoriesTable?.some(
        (category) => category.category === 'building works'
      )
  );

  const filteredverifiedElectrical = verifiedContractors.filter(
    (obj: { metadata: { categoriesTable: any[] } }) =>
      obj.metadata.categoriesTable?.some(
        (category) => category.category === 'electrical'
      )
  );

  const filteredUnverifiedWater = unverifiedContractors.filter(
    (obj: { metadata: { categoriesTable: any[] } }) =>
      obj.metadata.categoriesTable?.some(
        (category) => category.category === 'water'
      )
  );

  const filteredUnverifiedMechanical = unverifiedContractors.filter(
    (obj: { metadata: { categoriesTable: any[] } }) =>
      obj.metadata.categoriesTable?.some(
        (category) => category.category === 'mechanical'
      )
  );
  const filteredUnverifiedRoads = unverifiedContractors.filter(
    (obj: { metadata: { categoriesTable: any[] } }) =>
      obj.metadata.categoriesTable?.some(
        (category) => category.category === 'roads and other civil works'
      )
  );
  const filteredUnverifiedBuilding = unverifiedContractors.filter(
    (obj: { metadata: { categoriesTable: any[] } }) =>
      obj.metadata.categoriesTable?.some(
        (category) => category.category === 'building works'
      )
  );

  const filteredUnverifiedElectrical = unverifiedContractors.filter(
    (obj: { metadata: { categoriesTable: any[] } }) =>
      obj.metadata.categoriesTable?.some(
        (category) => category.category === 'electrical'
      )
  );

  const mapAllContractors = (contractors: any[] = []) =>
    contractors.map((item: any, index: number) => ({
      no: index + 1,
      spId: item.metadata?.idNo || '',
      id: item.id || '',
      date: item.createdDate || '',
      firstName: item.firstname || '',
      lastName: item.lastname || '',
      organizationName: item.metadata.organizationName || '',
      phone: item.metadata?.phone || '', // Add fallback
      category: item.metadata?.category || '', // Static value
      contractor: item.metadata?.contractor || '',
      level: item.metadata?.level || 'N/A',
      email: item.email || '',
      county: item.metadata?.county || '',
      subCounty: item.metadata?.subCounty || '',
      status: item.metadata?.profileCreated ? 'Complete' : 'Not Created',
    }));

  const mapContractors = (contractors: any[] = [], categoryToMatch: string) =>
    contractors.map((item: any, index: number) => {
      // Find the category that matches the passed categoryToMatch
      const matchedCategory = item.metadata.categoriesTable?.find(
        (category: { category: string }) =>
          category.category === categoryToMatch
      );

      return {
        no: index + 1,
        spId: item.metadata?.idNo || '',
        id: item.id || '',
        date: item.createdDate || '',
        firstName: item.firstname || '',
        lastName: item.lastname || '',
        organizationName: item.metadata.organizationName || '',
        phone: item.metadata?.phone || '', // Add fallback
        category: item.metadata.category || '', // Use the matched category or fallback
        contractor: matchedCategory ? matchedCategory.category : '', // Set contractor to matched category
        level: matchedCategory ? matchedCategory.subCategory : 'N/A',
        email: item.email || '',
        county: item.metadata?.county || '',
        subCounty: item.metadata?.subCounty || '',
        status: item.metadata?.profileCreated ? 'Complete' : 'Not Created',
      };
    });

  const allContractors = mapAllContractors(contractors);
  const waterContractorsVerified = mapContractors(
    filteredverifiedWater,
    'water'
  );
  const mechanicalContractorsVerified = mapContractors(
    filteredverifiedMechanical,
    'mechanical'
  );
  const roadsContractorsVerified = mapContractors(
    filteredverifiedRoads,
    'roads and other civil works'
  );
  const buildingContractorsVerified = mapContractors(
    filteredverifiedBuilding,
    'building works'
  );
  const electricalContractorsVerified = mapContractors(
    filteredverifiedElectrical,
    'electrical'
  );

  //UNVERIFIED CONTRACTORS

  const waterContractorsUnVerified = mapContractors(
    filteredUnverifiedWater,
    'water'
  );
  const mechanicalContractorsUnVerified = mapContractors(
    filteredUnverifiedMechanical,
    'mechanical'
  );
  const roadsContractorsUnVerified = mapContractors(
    filteredUnverifiedRoads,
    'roads and other civil works'
  );
  const buildingContractorsUnVerified = mapContractors(
    filteredUnverifiedBuilding,
    'building works'
  );
  const electricalContractorsUnVerified = mapContractors(
    filteredUnverifiedElectrical,
    'electrical'
  );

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
          <Tab.ListItem>All Contractors</Tab.ListItem>
          <Tab.ListItem>Unverified Contractors</Tab.ListItem>
          <Tab.ListItem>Verified Contractors</Tab.ListItem>
        </Tab.List>
        <Tab.Panels>
          {/* ALL CONTRACTORS */}

          <Tab.Panel>
            <div className="grid grid-cols-1 gap-6 @4xl:grid-cols-2 @7xl:grid-cols-12 3xl:gap-8">
              <AllContractorsTable
                className="relative  @4xl:col-span-2 @7xl:col-span-12"
                contractors={allContractors}
                title=" All Contractors"
              />
            </div>
          </Tab.Panel>

          {/* UNVERIFIED CONTRACTORS */}

          <Tab.Panel>
            <Tab>
              <Tab.List>
                <Tab.ListItem>Water</Tab.ListItem>
                <Tab.ListItem>Mechanical</Tab.ListItem>
                <Tab.ListItem>Electrical</Tab.ListItem>
                <Tab.ListItem>Roads and other civil work</Tab.ListItem>
                <Tab.ListItem>Building works</Tab.ListItem>
              </Tab.List>
              <Tab.Panels>
                <Tab.Panel>
                  {' '}
                  <div className="grid grid-cols-1 gap-6 @4xl:grid-cols-2 @7xl:grid-cols-12 3xl:gap-8">
                    <UnverifiedContractorsTable
                      className="relative  @4xl:col-span-2 @7xl:col-span-12"
                      contractors={waterContractorsUnVerified}
                      title=" Water Contractors"
                    />
                  </div>
                </Tab.Panel>
                <Tab.Panel>
                  {' '}
                  <div className="grid grid-cols-1 gap-6 @4xl:grid-cols-2 @7xl:grid-cols-12 3xl:gap-8">
                    <UnverifiedContractorsTable
                      className="relative  @4xl:col-span-2 @7xl:col-span-12"
                      contractors={mechanicalContractorsUnVerified}
                      title="Mechanical Contractors"
                    />
                  </div>
                </Tab.Panel>
                <Tab.Panel>
                  {' '}
                  <div className="grid grid-cols-1 gap-6 @4xl:grid-cols-2 @7xl:grid-cols-12 3xl:gap-8">
                    <UnverifiedContractorsTable
                      className="relative  @4xl:col-span-2 @7xl:col-span-12"
                      contractors={electricalContractorsUnVerified}
                      title="Electrical Contractors"
                    />
                  </div>
                </Tab.Panel>
                <Tab.Panel>
                  {' '}
                  <div className="grid grid-cols-1 gap-6 @4xl:grid-cols-2 @7xl:grid-cols-12 3xl:gap-8">
                    <UnverifiedContractorsTable
                      className="relative  @4xl:col-span-2 @7xl:col-span-12"
                      contractors={roadsContractorsUnVerified}
                      title="Roads Contractors"
                    />
                  </div>
                </Tab.Panel>
                <Tab.Panel>
                  {' '}
                  <div className="grid grid-cols-1 gap-6 @4xl:grid-cols-2 @7xl:grid-cols-12 3xl:gap-8">
                    <UnverifiedContractorsTable
                      className="relative  @4xl:col-span-2 @7xl:col-span-12"
                      contractors={buildingContractorsUnVerified}
                      title="Building Contractors"
                    />
                  </div>
                </Tab.Panel>
              </Tab.Panels>
            </Tab>
          </Tab.Panel>

          {/* VERIFIED CONTRACTORS */}

          <Tab.Panel>
            <Tab>
              <Tab.List>
                <Tab.ListItem>Water</Tab.ListItem>
                <Tab.ListItem>Mechanical</Tab.ListItem>
                <Tab.ListItem>Electrical</Tab.ListItem>
                <Tab.ListItem>Roads and other civil work</Tab.ListItem>
                <Tab.ListItem>Building works</Tab.ListItem>
              </Tab.List>
              <Tab.Panels>
                <Tab.Panel>
                  {' '}
                  <div className="grid grid-cols-1 gap-6 @4xl:grid-cols-2 @7xl:grid-cols-12 3xl:gap-8">
                    <UnverifiedContractorsTable
                      className="relative  @4xl:col-span-2 @7xl:col-span-12"
                      contractors={waterContractorsVerified}
                      title=" Water Contractors"
                    />
                  </div>
                </Tab.Panel>
                <Tab.Panel>
                  {' '}
                  <div className="grid grid-cols-1 gap-6 @4xl:grid-cols-2 @7xl:grid-cols-12 3xl:gap-8">
                    <UnverifiedContractorsTable
                      className="relative  @4xl:col-span-2 @7xl:col-span-12"
                      contractors={mechanicalContractorsVerified}
                      title="Mechanical Contractors"
                    />
                  </div>
                </Tab.Panel>
                <Tab.Panel>
                  {' '}
                  <div className="grid grid-cols-1 gap-6 @4xl:grid-cols-2 @7xl:grid-cols-12 3xl:gap-8">
                    <UnverifiedContractorsTable
                      className="relative  @4xl:col-span-2 @7xl:col-span-12"
                      contractors={electricalContractorsVerified}
                      title="Electrical Contractors"
                    />
                  </div>
                </Tab.Panel>
                <Tab.Panel>
                  {' '}
                  <div className="grid grid-cols-1 gap-6 @4xl:grid-cols-2 @7xl:grid-cols-12 3xl:gap-8">
                    <UnverifiedContractorsTable
                      className="relative  @4xl:col-span-2 @7xl:col-span-12"
                      contractors={roadsContractorsVerified}
                      title="Roads Contractors"
                    />
                  </div>
                </Tab.Panel>
                <Tab.Panel>
                  {' '}
                  <div className="grid grid-cols-1 gap-6 @4xl:grid-cols-2 @7xl:grid-cols-12 3xl:gap-8">
                    <UnverifiedContractorsTable
                      className="relative  @4xl:col-span-2 @7xl:col-span-12"
                      contractors={buildingContractorsVerified}
                      title="Building Contractors"
                    />
                  </div>
                </Tab.Panel>
              </Tab.Panels>
            </Tab>
          </Tab.Panel>
        </Tab.Panels>
      </Tab>
    </div>
  );
}
