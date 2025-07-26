import { metaObject } from '@/config/site.config';
import PageHeader from '@/app/shared/commons/page-header';
import apiRequest from '@/lib/apiService';
import { BASE_URL } from '@/lib/axios';
import { getServerSession } from 'next-auth';
import { authOptions } from '@/app/api/auth/[...nextauth]/auth-options';
import CreateHardwareProfileForm from '@/app/shared/service-provider/profile/create-profile/hardware';

export const metadata = {
  ...metaObject('Profile'),
};

let pageHeader = {
  title: 'Hardware Profile Creation',
  breadcrumb: [
    {
      href: '',
      name: 'Service Providers',
    },
    {
      href: '',
      name: 'Hardware',
    },
    {
      name: 'Create profile',
    },
  ],
};


const capitalizeFirstLetter = (string: any) => {
  if (!string) return '';
  return string.charAt(0).toUpperCase() + string.slice(1);
};

const fetchUserDetails = async (userId: string) => {
  const session = await getServerSession(authOptions);

  try {
    const userDetails = await apiRequest({
      method: 'GET',
      endpoint: `/users/${userId}`,
    });
    return userDetails;
  } catch (error) {
    console.error('Failed to fetch transaction details:', error);
    return null;
  }
};

export default async function HardwareCreateProfilePage(
  { searchParams }: { searchParams: any }
) {
  const userId = searchParams.profileId;
  const user = await fetchUserDetails(userId);
  return (
    <>
      <PageHeader
        title={pageHeader.title}
        breadcrumb={pageHeader.breadcrumb}
      ></PageHeader>
      <CreateHardwareProfileForm userDetails={user} />
    </>
  );
}
