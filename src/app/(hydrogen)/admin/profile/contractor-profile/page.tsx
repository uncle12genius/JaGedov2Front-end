// import Link from 'next/link';
// import { PiPlusBold } from 'react-icons/pi';
import { metaObject } from '@/config/site.config';
import PageHeader from '@/app/shared/commons/page-header';
// import { Button } from 'rizzui';
// import { routes } from '@/config/routes';
// import CreateEditProduct from '@/app/shared/admin/product/create-edit';
// import CreateCustomerForm from '@/app/shared/admin/profile/create-profile/customers/page';
// import CreateFundiProfileForm from '@/app/shared/service-provider/profile/create-profile/fundi';
import apiRequest from '@/lib/apiService';
import AdminCreateContractorProfileForm from '.';

export const metadata = {
  ...metaObject('Profile'),
};

const pageHeader = {
  title: 'Contractor Profile ',
  breadcrumb: [
    {
      href: '',
      name: 'Service Providers',
    },
    {
      href: '',
      name: 'Contractors',
    },
    {
      name: 'Create profile',
    },
  ],
};

export default async function ContractorCreateProfilePage({
  searchParams,
}: {
  searchParams: any;
}) {
  const fetchUserDetails = async () => {
    try {
      const userDetails = await apiRequest({
        method: 'GET',
        endpoint: `/users/${searchParams.profileId}`,
      });
      return userDetails;
    } catch (error) {
      console.error('Failed to fetch transaction details:', error);
      return null;
    }
  };

  const user = await fetchUserDetails();
  return (
    <>
      <PageHeader
        title={pageHeader.title}
        breadcrumb={pageHeader.breadcrumb}
      ></PageHeader>

      <AdminCreateContractorProfileForm userDetails={user} />
    </>
  );
}
