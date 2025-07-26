import { metaObject } from '@/config/site.config';
import PageHeader from '@/app/shared/commons/page-header';
import apiRequest from '@/lib/apiService';
import { getServerSession } from 'next-auth';
import { authOptions } from '@/app/api/auth/[...nextauth]/auth-options';
import EditHardwareProfileContactDetails from '@/app/shared/service-provider/profile/edit-profile/hardware';

export const metadata = {
  ...metaObject('Profile View'),
};

// let pageHeader: { title: any; breadcrumb: any };

const capitalizeFirstLetter = (string: any) => {
  if (!string) return '';
  return string.charAt(0).toUpperCase() + string.slice(1);
};

const fetchUserDetails = async (id: string) => {
  const session = await getServerSession(authOptions);

  const customerType = capitalizeFirstLetter(session?.user.metadata.type);

  try {
    const userDetails = await apiRequest({
      method: 'GET',
      endpoint: `/users/${id}`,
    });
    return userDetails;
  } catch (error) {
    console.error('Failed to fetch transaction details:', error);
    return null;
  }
};

const pageHeader = {
  title: 'Edit Hardware Profile',
  breadcrumb: [
    {
      href: '/',
      name: 'Home',
    },
    {
      name: 'Profile',
    },
  ],
};

export default async function EditHardwareProfileContactDetailsPage({
  searchParams,
}: {
  searchParams: any;
}) {
  const userId = searchParams.profileId;
  
  const user = await fetchUserDetails(userId);
  const profileCreated = user.metadata.profileCreated;
  return (
    <>
      <PageHeader
        title={pageHeader.title}
        breadcrumb={pageHeader.breadcrumb}
      ></PageHeader>
      <EditHardwareProfileContactDetails
        userDetails={user}
        editProfileId={searchParams.profileId}
        profileCreated={profileCreated}
      />
    </>
  );
}
