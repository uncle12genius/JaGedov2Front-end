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
import AdminCreateProfessionalProfileForm from '.';

export const metadata = {
  ...metaObject('Profile'),
};

const pageHeader = {
  title: 'Professional Profile Creation',
  breadcrumb: [
    {
      href: '',
      name: 'Service Providers',
    },
    {
      href: '',
      name: 'Professional',
    },
    {
      name: 'Create profile',
    },
  ],
};

export default async function FundiCreateProfilePage({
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
      console.error('Failed to fetch  details:', error);
      return null;
    }
  };

  const user = await fetchUserDetails();
  const profileCreated = user.metadata.profileCreated;
  return (
    <>
      <PageHeader
        title={pageHeader.title}
        breadcrumb={pageHeader.breadcrumb}
      ></PageHeader>

      <AdminCreateProfessionalProfileForm userDetails={user} />
    </>
  );
}
