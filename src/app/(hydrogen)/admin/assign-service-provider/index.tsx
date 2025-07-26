'use client';

import PageHeader from '@/app/shared/commons/page-header';

import FundisTable from '@/app/shared/admin/dashboard/tables/fundi';
import apiRequest from '@/lib/apiService';
import AssignProfessionalsTable from '@/app/shared/admin/dashboard/tables/assign-professionals';
import AssignContractorsTable from '@/app/shared/admin/dashboard/tables/assign-contractors';
import ProfessionalAssignmentFilters from '@/app/shared/explore-listing/professional-filters';
import { useSearchParams } from 'next/navigation';
import { useEffect, useState } from 'react';
import FundiAssignmentFilters from '@/app/shared/explore-listing/fundi-filters';
import ContractorAssignmentFilters from '@/app/shared/explore-listing/contractor-filters';

interface PageProps {
  fundiList?: any;
  professionalList?: any;
  contractorList?: any;
}

const pageHeader = {
  title: 'Assign Service Providers',
};

export default function AddtoServiceProvidersIndex({
  fundiList,
  contractorList,
  professionalList,
}: PageProps) {
  const searchParams = useSearchParams();
  const serviceProviderPath = searchParams.get('category');

  const [filteredList, setFilteredList] = useState(professionalList);
  const [filteredFundiList, setfilteredFundiList] = useState(fundiList);
  const [filterContractorList, setfilterContractorList] = useState(fundiList);

  useEffect(() => {
    const skill = searchParams.get('skill');
    const county = searchParams.get('county');
    const contractor = searchParams.get('contractor');
    const profession = searchParams.get('profession');

    if (serviceProviderPath === 'professional') {
      const filtered = professionalList.filter((item: any) => {
        const matchesCounty = county
          ? item.county.toLowerCase() === county.toLowerCase()
          : true;
        const matchesProfession = profession
          ? item.profession.toLowerCase() === profession.toLowerCase()
          : true;
        return matchesCounty && matchesProfession;
      });
      setFilteredList(filtered);
    } else if (serviceProviderPath === 'fundi') {
      const filteredFundi = fundiList.filter((item: any) => {
        const matchesCounty = county
          ? item.county.toLowerCase() === county.toLowerCase()
          : true;
        const matchesSkill = skill
          ? item.skill.toLowerCase() === skill.toLowerCase()
          : true;
        return matchesCounty && matchesSkill;
      });
      setfilteredFundiList(filteredFundi);
    } else {
      const filterdContractor = contractorList.filter((item: any) => {
        const matchesCounty = county
          ? item.county.toLowerCase() === county.toLowerCase()
          : true;
        const matchesContractor = contractor
          ? item.contractor.toLowerCase() === contractor.toLowerCase()
          : true;
        return matchesCounty && matchesContractor;
      });
      setfilterContractorList(filterdContractor);
    }
  }, [searchParams]);

  return (
    <div className="@container">
      <PageHeader title={pageHeader.title}></PageHeader>

      {serviceProviderPath === 'fundi' && (
        <>
          <FundiAssignmentFilters className="mb-3 flex justify-end" />
          <FundisTable fundis={filteredFundiList} />
        </>
      )}
      {serviceProviderPath === 'professional' && (
        <>
          <ProfessionalAssignmentFilters className="mb-3 flex justify-end" />
          <AssignProfessionalsTable professionals={filteredList} />
        </>
      )}
      {serviceProviderPath === 'contractor' && (
        <>
          <ContractorAssignmentFilters className="mb-3 flex justify-end" />
          <AssignContractorsTable contractors={filterContractorList} />
        </>
      )}

      <div className="mt-6">
        {/* <ToastButton
          title="Assign "
          message="Request Assigned!"
          route={routes.admin.dashboard}
        /> */}
      </div>
    </div>
  );
}
