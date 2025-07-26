import { metaObject } from '@/config/site.config';
import EditProfileContactDetails from '@/app/shared/service-provider/profile/edit-profile';
import PageHeader from '@/app/shared/commons/page-header';
import apiRequest from '@/lib/apiService';
import EditHardwareProfileContactDetails from '@/app/shared/service-provider/profile/edit-profile/hardware';

export const metadata = {
  ...metaObject('Profile View'),
};

const pageHeader = {
  title: 'Profile',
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

export default async function EditProfileContactDetailsPage({
  searchParams,
}: {
  searchParams: any;
}) {
  const fetchUserDetails = async () => {
    try {
      const userDetails = await apiRequest({
        method: 'GET',
        endpoint: `/users/${searchParams.id}`,
      });
      return userDetails;
    } catch (error) {
      console.error('Failed to fetch transaction details:', error);
      return null;
    }
  };

  const user = await fetchUserDetails();
  const profileCreated = user.metadata.profileCreated;
  console.log(user, 'userDetails');

  return (
    <>
      <PageHeader
        title={pageHeader.title}
        breadcrumb={pageHeader.breadcrumb}
      ></PageHeader>
      <EditHardwareProfileContactDetails
        editProfileId={searchParams.id}
        userDetails={user}
        profileCreated={profileCreated}
        // passedUserId={searchParams.id}
      />
    </>
  );
}
