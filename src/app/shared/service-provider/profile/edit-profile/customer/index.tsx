'use client';

import { Title, Button, Modal, Tab } from 'rizzui';
import { useState } from 'react';
// import EditProfileCard from './edit-profile-card';
import EditProfileCard from '../edit-profile-card';
import ProfileChunkedGrid from '@/app/shared/profile-chunked-grid';
import { usePathname, useRouter, useSearchParams } from 'next/navigation';
import axios from 'axios';
import { BASE_URL } from '@/lib/axios';
import { routes } from '@/config/routes';
import { Loader } from 'rizzui';
import { useSession } from 'next-auth/react';

interface Data {
  [key: string]: string | null;
}

const splitData = (data: Data, keys: string[]) => {
  const result: Data = {};
  keys.forEach((key) => {
    if (data[key] !== undefined) {
      result[key] = data[key];
    }
  });
  return result;
};

const organizationCustomerKeys = ['Pin', 'Business Registration Certificate'];
const uploadsKeys = ['Pin', 'Registration Certificate', 'Resume/CV', 'Nca'];
const fundiuploadKeys = ['ID', 'Evaluation Form', 'NCA Card', 'Certificates'];

const contractorUploadKeys = [
  'ID',
  'NCA Registration Card',
  'Certificates',
  'Business Registration',
  'Company Profile',
  'Portfolio',
];
const professionalUploadKeys = [
  'ID',
  'KRA Pin',
  'NCA Registration Card',
  'Certificates',
  'Portfolio',
  'CV',
];

//organization keys
const orgCompanyDetailsKeys = [
  'Type',
  'Organization Name',
  'Email Address',
  'County',
  'Sub County',
  'Estate',
  'Phone Number',
  'Contact person first name',
  'Contact person last name'
];

const orgContactPersonKeys = [
  'First Name',
  'Last Name',
  'Email Address',
  'Phone Number',
];

//individual address details
const individualAddressKeys = [
  'Type',
  'Email Address',
  'County',
  'Sub County',
  'Estate',
];

const individualContactKeys = [
  'First Name',
  'Last Name',
  'Phone Number',
  'Gender',
];

const individualUploadKeys = ['KRA Pin', 'ID/Passport'];

const organizationUploadKeys = ['KRA Pin', 'Business Registration Certificate'];

const personalKeys = [
  'First Name',
  'Last Name',
  'Gender',
  'Email Address',
  'Phone Number',
  'County',
  'Sub County',
  'Estate',
  'Approval Status',
];

const fundiPersonalDetailsKeys = [
  'Id Number',
  'Registered As',
  'First Name',
  'Last Name',
  'Email Address',
  'Gender',
  'Phone Number',
  'County',
  'Sub County',
  'Estate',
];

const fundiAccountDetailKeys = [
  'Skill',
  'Level',
  'Years of Experience',
  'Registered As',
];

const professionalAccountDetailKeys = [
  'Registered As',
  'Profession',
  'Level',
  'Years of Experience',
];

const constractorAccountDetailKeys = [
  'Registered As',
  'Contractor',
  'Level',
  'Years of Experience',
];

export default function EditProfileContactDetails({
  userDetails,
  editProfileId,
  profileCreated,
}: {
  profileCreated: boolean;
  userDetails: any;
  editProfileId: string;
}) {
  const user = useSession();
  editProfileId = user.data?.user.id || '';
  const [modalState, setModalState] = useState(false);
  const [editMode, setEditMode] = useState(false);
  const pathname = usePathname();
  const searchParams = useSearchParams();
  const userId = searchParams.get('id');
  const router = useRouter();
  const [isLoading, setIsLoading] = useState(false);
  const [isApproving, setIsApproving] = useState(false);

  const level = userDetails.metadata.level;

  const handleEditClick = async () => {
    sessionStorage.clear();
    setIsLoading(true);

    try {
      if (pathname.includes('admin')) {
        if (pathname.includes('fundi')) {
          router.push(
            `${routes.admin.createFundiProfile}?profileId=${editProfileId}`
          );
        }

        if (pathname.includes('professional')) {
          router.push(
            `${routes.admin.createProfessionalProfile}?profileId=${editProfileId}`
          );
        }
      }

      if (pathname.includes('service-provider')) {
        if (pathname.includes('contractor')) {
          router.push(
            `${routes.serviceProvider.contractor.editContractorProfile}?profileId=${editProfileId}`
          );
        } else if (pathname.includes('professional')) {
          router.push(
            `${routes.serviceProvider.professional.editProfessionalProfile}?profileId=${editProfileId}`
          );
        } else if (pathname.includes('fundi')) {
          router.push(
            `${routes.serviceProvider.fundi.editFundiProfile}?profileId=${editProfileId}`
          );
        }
      } else if (pathname.includes('customer')) {
        router.push(
          `${routes.customers.editProfileDetails}?profileId=${editProfileId}`
          // route = `${routes.customers.editProfileDetails}?profileId=${editProfileId}`;
        );
      } else if (pathname.includes('organization')) {
        router.push(
          `${routes.admin.createOrgCustomerProfile}?profileId=${editProfileId}`
        );
      } else if (pathname.includes('individual')) {
        router.push(
          `${routes.admin.createIndividualProfile}?profileId=${editProfileId}`
        );
      } else {
        router.push(
          `${routes.admin.createFundiProfile}?profileId=${editProfileId}`
        );
      }
    } finally {
      setIsLoading(false);
      router.refresh();
    }
  };

  const createAndAssignAssettoUser = async () => {
    setIsApproving(true);

    try {
      let assetName = 'Fundi';
      if (pathname.includes('professional')) {
        assetName = 'Professional';
      } else if (pathname.includes('contractor')) {
        assetName = 'Contractor';
      }

      const createCategoryResponse = await axios.post(
        `${BASE_URL}/categories`,
        { name: assetName },
        {
          headers: {
            Authorization: process.env.NEXT_PUBLIC_SECRET_AUTH_TOKEN,
          },
        }
      );

      const createAssetTypeResponse = await axios.post(
        `${BASE_URL}/asset-types`,
        {
          name: assetName,
          timeBased: 'false',
        },
        {
          headers: {
            Authorization: process.env.NEXT_PUBLIC_SECRET_AUTH_TOKEN,
          },
        }
      );

      const assetPayload = {
        name: assetName,
        categoryId: createCategoryResponse.data.id,

        assetTypeId: createAssetTypeResponse.data.id,

        ownerId: userId,
        customAttributes: {
          estate: userDetails.metadata.estate,
          email: userDetails.metadata.email,
          phone: userDetails.metadata.phone,
          subcounty: userDetails.metadata.subCounty,
          county: userDetails.metadata.county,
          skill: userDetails.metadata.skill,
          profession: userDetails.metadata.profession,
          contractor: userDetails.metadata.contractor,
          level,
          lastName: userDetails.metadata.lastname,
          firstName: userDetails.metadata.firstname,
        },
        metadata: {
          userId: userDetails.id,
          ...userDetails.metadata,
          level,
        },
      };

      const createAssetResponse = await axios.post(
        `${BASE_URL}/assets`,
        assetPayload,
        {
          headers: {
            Authorization: process.env.NEXT_PUBLIC_SECRET_AUTH_TOKEN,
          },
        }
      );

      const userPayload = {
        metadata: {
          assetId: createAssetResponse.data.id,
          approvalStatus: 'approved',
        },
      };

      const userResponse = await axios.patch(
        `${BASE_URL}/users/${userId}`,
        userPayload,
        {
          headers: {
            Authorization: process.env.NEXT_PUBLIC_SECRET_AUTH_TOKEN,
          },
        }
      );

      if (userResponse) {
        router.refresh();
      }

      await axios.post(
        `${process.env.NEXT_PUBLIC_DOMAIN}/sendSPApproveNotification`,
        userResponse.data,
        {
          headers: {
            Authorization: process.env.NEXT_PUBLIC_SECRET_AUTH_TOKEN,
          },
        }
      );

      setModalState(true);

      setIsApproving(false);
    } catch (error) {
      console.error('Error saving data:', error);
    }
  };

  const contractor = pathname.includes('contractor');
  const isAdmin = pathname.includes('admin');
  const isCustomer =
    pathname.includes('individual') || pathname.includes('organization');

  const data: Data = {
    ID: userDetails.metadata.idPic || null,
    'Years of Experience': userDetails.metadata.years,
    'Registered As': userDetails.metadata.category,
    Skill: userDetails.metadata.skill,
    Profession: userDetails.metadata.profession,
    Contractor: userDetails.metadata.contractor,
    Level: userDetails.metadata.level,
    'Phone Number': userDetails.metadata?.phone,
    'Organization Name': userDetails.metadata.organizationName,
    'First Name': userDetails.firstname,
    Gender: userDetails.metadata.gender,
    'Last Name': userDetails.lastname,
    'Email Address': userDetails.email,
    'Contact person first name': userDetails.metadata?.contactPersonfirstName,
    'Contact person last name': userDetails.metadata?.contactPersonlastName,
    County: userDetails.metadata?.county,
    'Sub County': userDetails.metadata?.subCounty,
    Estate: userDetails.metadata?.estate,
    'Approval Status': userDetails.metadata.status,
    Type: userDetails.metadata.type,
    'Registration Certificate': userDetails.metadata.regNo || null,
    'Registration Number': userDetails.metadata.registrationNumber || null,
    Pin: userDetails.metadata.pin || null,
    Certificates: userDetails.metadata.certificates || null,
    'NCA Registration Card': userDetails.metadata.ncaLicence || null,
    'NCA Card': userDetails.metadata.ncaCard || null,
    Portfolio: userDetails.metadata.portfolio || null,
    'Business Registration': userDetails.metadata.businessRegistration || null,
    'Company Profile': userDetails.metadata.companyProfile || null,
    CV: userDetails.metadata.cv || null,
    'KRA Pin': userDetails.metadata.kraPin || null,
    'ID/Passport': userDetails.metadata.idPic || null,
    'Business Registration Certificate': userDetails.metadata.regNo || null,
  };

  const customerType = userDetails?.metadata.type;
  const userType = userDetails?.metadata.type;

  const userRole = userDetails.metadata.role;

  const approvalStatus = userDetails.metadata.approvalStatus;

  // Choose the correct personalKeys based on customerType
  const firstTileKeys =
    customerType === 'organization'
      ? orgCompanyDetailsKeys
      : customerType === 'individual'
        ? individualAddressKeys
        : userRole === 'fundi'
          ? fundiPersonalDetailsKeys
          : personalKeys;

  const secondTileKeys =
    customerType === 'organization'
      ? orgContactPersonKeys
      : customerType === 'individual'
        ? individualContactKeys
        : userRole === 'fundi'
          ? fundiAccountDetailKeys
          : userRole === 'professional'
            ? professionalAccountDetailKeys
            : userRole === 'contractor'
              ? constractorAccountDetailKeys
              : personalKeys;

  const uploadTileKeys =
    userRole === 'fundi'
      ? fundiuploadKeys
      : customerType === 'individual'
        ? individualUploadKeys
        : customerType === 'organization'
          ? organizationUploadKeys
          : userRole === 'contractor'
            ? contractorUploadKeys
            : userRole === 'professional'
              ? professionalUploadKeys
              : organizationCustomerKeys;

  const uploads = splitData(data, uploadsKeys);
  const personalDetails: any = splitData(data, firstTileKeys);

  const firstTileDetails: any = splitData(data, firstTileKeys);
  const secondTileDetails: any = splitData(data, secondTileKeys);
  const uploadDetails: any = splitData(data, uploadTileKeys);
  
  return (
    <div className="@container">
      {isLoading && (
        <div className="flex items-center justify-center">
          <Loader size="lg" />
        </div>
      )}
      <Modal isOpen={modalState} onClose={() => setModalState(false)}>
        <div className="p-20 text-lg font-bold">
          User approved successfully.
        </div>
      </Modal>

      <Tab>
        <Tab.List>
          <Tab.ListItem>
            {customerType === 'individual'
              ? 'Address Details'
              : userRole === 'fundi' ||
                  userRole === 'professional' ||
                  userRole === 'contractor'
                ? 'Personal Details'
                : 'Company Details'}
          </Tab.ListItem>
          {userType === 'individual' && (
            <Tab.ListItem>
              {' '}
              {customerType === 'individual'
                ? 'Contact Details'
                : userRole === 'fundi' ||
                    userRole === 'professional' ||
                    userRole === 'contractor'
                  ? 'Account Details'
                  : 'Contact Person'}
            </Tab.ListItem>
          )}

          <Tab.ListItem>Uploads</Tab.ListItem>
        </Tab.List>
        <Tab.Panels>
          <Tab.Panel>
            <div className="flex flex-col items-start space-y-4 pt-5 md:grid md:grid-cols-1 md:space-y-0 lg:grid-cols-3 lg:gap-6">
              <div className="flex flex-col space-y-4">
                <EditProfileCard
                  userDetails={userDetails}
                  editMode={editMode}
                  setEditMode={setEditMode}
                  setModalState={setModalState}
                  isApproved={approvalStatus}
                />
                <Button
                  onClick={handleEditClick}
                  as="span"
                  className="h-[38px] w-32 cursor-pointer shadow md:h-10"
                >
                  Edit Profile
                </Button>
              </div>

              <div className="space-y-4 lg:col-span-2">
                <div className="mb-3.5">
                  <Title as="h3" className="text-base font-semibold">
                    {customerType === 'individual'
                      ? 'Address Details'
                      : userRole === 'fundi'
                        ? 'Personal Details'
                        : 'Company Details'}
                  </Title>
                </div>
                <div className="rounded-lg border border-gray-300 bg-gray-0 p-4">
                  <ProfileChunkedGrid
                    data={firstTileDetails}
                    dataChunkSize={16}
                    editMode={editMode}
                  />
                </div>
                {isAdmin &&
                  !isCustomer &&
                  profileCreated &&
                  userDetails.metadata.approvalStatus !== 'approved' && (
                    <Button
                      onClick={createAndAssignAssettoUser}
                      as="span"
                      className="mt-6 h-[38px] cursor-pointer shadow md:h-10"
                    >
                      {isApproving ? (
                        <Loader size="sm" /> // Display loader when approving
                      ) : (
                        'Approve'
                      )}
                    </Button>
                  )}
              </div>
            </div>
          </Tab.Panel>

          {userType === 'individual' && (
            <Tab.Panel>
              <div className="flex flex-col items-start space-y-4 pt-5 md:grid md:grid-cols-1 lg:grid-cols-3 lg:gap-6">
                <EditProfileCard
                  userDetails={userDetails}
                  editMode={editMode}
                  setEditMode={setEditMode}
                  setModalState={setModalState}
                  isApproved={approvalStatus}
                />
                <div className="space-y-4 lg:col-span-2">
                  <div className="mb-3.5">
                    <Title as="h3" className="text-base font-semibold">
                      {customerType === 'individual'
                        ? 'Contact Details'
                        : userRole === 'fundi' ||
                            userRole === 'professional' ||
                            userRole === 'contractor'
                          ? 'Account Details'
                          : 'Contact Person'}
                    </Title>
                  </div>
                  <div className="rounded-lg border border-gray-300 bg-gray-0 p-4">
                    <ProfileChunkedGrid
                      data={secondTileDetails}
                      dataChunkSize={16}
                      editMode={editMode}
                    />
                  </div>
                </div>
              </div>
            </Tab.Panel>
          )}

          <Tab.Panel>
            <div className="flex flex-col items-start space-y-4 pt-5 md:grid md:grid-cols-1 lg:grid-cols-3 lg:gap-6">
              <EditProfileCard
                userDetails={userDetails}
                editMode={editMode}
                setEditMode={setEditMode}
                setModalState={setModalState}
                isApproved={approvalStatus}
              />

              <div className="space-y-4 lg:col-span-2">
                <div className="mb-3.5">
                  <Title as="h3" className="text-base font-semibold">
                    Uploads
                  </Title>
                </div>
                <div className="rounded-lg border border-gray-300 bg-gray-0 p-4">
                  <ProfileChunkedGrid
                    data={uploadDetails}
                    dataChunkSize={16}
                    editMode={editMode}
                  />
                </div>
              </div>
            </div>
          </Tab.Panel>
        </Tab.Panels>
      </Tab>
    </div>
  );
}
