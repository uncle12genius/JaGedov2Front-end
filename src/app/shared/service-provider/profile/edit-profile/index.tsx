'use client';

import { Title, Button, Modal, Tab } from 'rizzui';
import { useState } from 'react';
import EditProfileCard from './edit-profile-card';
import ProfileChunkedGrid from '@/app/shared/profile-chunked-grid';
import { usePathname, useRouter, useSearchParams } from 'next/navigation';
import axios from 'axios';
import { BASE_URL } from '@/lib/axios';
import { routes } from '@/config/routes';
import { Loader } from 'rizzui';
import { useSession } from 'next-auth/react';
import toast from 'react-hot-toast';
import ViewPreviousWorkAttachments from './view-previous-attachments';
import ContractorCategories from './contractor-categories';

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

const uploadsKeys = ['Pin', 'Registration Certificate', 'Resume/CV', 'Nca'];
const fundiuploadKeys = ['ID', 'Evaluation Form', 'NCA Card', 'Certificates'];

const contractorUploadKeys = [
  'Pin Certificate',
  'Business Registration',
  'Company Profile',
  'Business Permit',
];
const professionalUploadKeys = [
  'ID/Passport Front',
  'ID/Passport Back',
  'Registration Certificates',
  'Certificates',
  'Resume/CV',
];

//organization keys
const orgCompanyDetailsKeys = [
  'Type',
  'Organization Name',
  'Email Address',
  'County',
  'Sub County',
  'Estate',
];

const individualUploadKeys = ['KRA Pin', 'ID/Passport'];

const organizationUploadKeys = ['KRA Pin', 'Business Registration Certificate'];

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

const personalKeys = [
  'First Name',
  'Last Name',
  'Gender',
  'Email Address',
  'Phone Number',
  'National Id',
  'County',
  'Sub County',
  'Estate',
  'Approval Status',
];

const organizationFirstTileKeys = [
  'Organization Name',
  'Email Address',
  'Phone Number',
  'County',
  'Sub County',
  'Estate',
  'Approval Status',
];

const contractorContactPersonKeys = [
  'Contact Person First Name',
  'Contact Person Last Name',
  'Email Address',
  'County',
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
  'Contact Person First Name',
  'Contact Person Last Name',
  'Email Address',
  'County',
];

export default function EditProfileContactDetails({
  userDetails,
  editProfileId,
  profileCreated,
  passedUserId,
}: {
  profileCreated: boolean;
  userDetails: any;
  editProfileId: string;
  passedUserId: string;
}) {
  const user = useSession();
  editProfileId = user.data?.user.id || '';

  const previousAttachments =
    userDetails.metadata?.previousWorkAttachments || [];

  const structuredAttachments = previousAttachments?.map(
    (upload: { docName?: string; attachment: string }) => ({
      name: upload?.docName || '', // Use upload.attachment
      url: upload?.attachment, // Use upload.attachment for the URL
    })
  );

  const [modalState, setModalState] = useState(false);
  const [editMode, setEditMode] = useState(false);
  const pathname = usePathname();
  const searchParams = useSearchParams();
  const userId = searchParams.get('id');
  const router = useRouter();
  const [isLoading, setIsLoading] = useState(false);
  const [isApproving, setIsApproving] = useState(false);

  const level = userDetails?.metadata?.level;

  const contractorCategoriesAttachments =
    userDetails.metadata?.categoriesTable || [];

  const structuredCategoriesAttachments = contractorCategoriesAttachments?.map(
    (contractorCategory: {
      subCategory: string;
      category: string;
      ncaCard: string;
      level: string;
      attachment: string;
    }) => ({
      name: contractorCategory.category,
      level: contractorCategory.subCategory,

      url: contractorCategory.ncaCard,
    })
  );

  const handleEditClick = async () => {
    setIsLoading(true);

    try {
      let route = '';

      if (pathname.startsWith('/customers')) {
        route = `${routes.customers.editProfileDetails}?profileId=${editProfileId}`;
      } else if (pathname.startsWith('/admin')) {
        if (pathname.includes('fundi')) {
          route = `${routes.admin.createFundiProfile}?profileId=${passedUserId}`;
        } else if (pathname.includes('professional')) {
          route = `${routes.admin.createProfessionalProfile}?profileId=${passedUserId}`;
        } else if (pathname.includes('contractor')) {
          route = `${routes.admin.createContractorProfile}?profileId=${passedUserId}`;
        } else if (pathname.includes('contractor-profile')) {
          route = `${routes.admin.createContractorProfile}?profileId=${passedUserId}`;
        } else if (pathname.includes('organization')) {
          route = `${routes.admin.createOrgCustomerProfile}?profileId=${passedUserId}`;
        } else if (pathname.includes('individual')) {
          route = `${routes.admin.createIndividualProfile}?profileId=${passedUserId}`;
        } else {
          route = `${routes.admin.createFundiProfile}?profileId=${passedUserId}`;
        }
      } else if (pathname.includes('service-provider')) {
        if (pathname.includes('contractor')) {
          route = `${routes.serviceProvider.contractor.editContractorProfile}?profileId=${editProfileId}`;
        } else if (pathname.includes('professional')) {
          route = `${routes.serviceProvider.professional.editProfessionalProfile}?profileId=${editProfileId}`;
        } else if (pathname.includes('fundi')) {
          route = `${routes.serviceProvider.fundi.editFundiProfile}?profileId=${editProfileId}`;
        }
      }

      if (route) {
        router.push(route);
      }
    } finally {
      setIsLoading(false);
      router.refresh();
    }
  };

  interface CustomAttributes {
    contractorCategories: string[];
    [key: string]: any;
  }

  interface AssetPayload {
    name: string;
    categoryId: any;
    assetTypeId: any;
    ownerId: string | null;
    customAttributes: CustomAttributes;
    metadata: any;
  }

  const unverifyUser = async (userId: string) => {
    setIsApproving(true);

    const assetPayload = {
      customAttributes: {
        active: false,
      },
    };

    const userPayload = {
      metadata: {
        approvalStatus: 'pending',
      },
    };

    try {
      await axios.patch(
        `${process.env.NEXT_PUBLIC_BASE_URL}/assets/${userDetails.metadata.assetId}`,

        assetPayload,
        {
          headers: {
            Authorization: process.env.NEXT_PUBLIC_SECRET_AUTH_TOKEN,
          },
        }
      );
      setIsApproving(false);
      router.refresh();

      await axios.patch(
        `${process.env.NEXT_PUBLIC_BASE_URL}/users/${userId}`,

        userPayload,
        {
          headers: {
            Authorization: process.env.NEXT_PUBLIC_SECRET_AUTH_TOKEN,
          },
        }
      );
      setIsApproving(false);
      router.refresh();

      toast.success('User Unverified');
    } catch (error) {
      setIsApproving(false);

      console.error('Error unverifying user', error);
      toast.error('Unable to unverify user please try again later');
    }
  };



  const verifyUser = async () => {
    setIsApproving(true);

    const existingAssetId = userDetails.metadata.assetId;
    if (userRole !== 'contractor') {
      const levelEntered = userDetails.metadata.level.length > 0;

      if (levelEntered === false) {
        toast.error(
          'Please enter the service provider level first before approving their profile'
        );
        setIsApproving(false);
        return;
      }
    }

    if (userDetails)
      if (!existingAssetId) {
        try {
          let assetName = 'Fundi';
          if (pathname.includes('professional')) {
            assetName = 'Professional';
          } else if (pathname.includes('contractor')) {
            assetName = 'Contractor';
          }

          const assetPayload: AssetPayload = {
            name: assetName,
            categoryId: process.env.NEXT_PUBLIC_CATEGORY_ID,

            assetTypeId: process.env.NEXT_PUBLIC_ASSET_TYPE,

            ownerId: userId,
            customAttributes: {
              contractorCategories:
                userDetails?.metadata?.categoriesTable?.map(
                  (item: { category: string }) =>
                    item.category.charAt(0).toUpperCase() +
                    item.category.slice(1).toLowerCase()
                ) || [],

              estate: userDetails.metadata.estate,
              email: userDetails.metadata.email,
              phone: userDetails.metadata.phone,
              subcounty: userDetails.metadata.subCounty,
              county: userDetails.metadata.county,
              skill: userDetails.metadata.skill,
              profession: userDetails.metadata.profession,
              contractor: userDetails.metadata.contractor,
              active: true,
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

          if (Array.isArray(userDetails.metadata.categoriesTable)) {
            // Only iterate if categoriesTable is an array
            userDetails.metadata.categoriesTable.forEach(
              (item: { category: string; subCategory: any }) => {
                // Dynamically assign the level based on the category
                if (item.category === 'electrical') {
                  assetPayload.customAttributes.contractorElectricalLevel =
                    item.subCategory;
                }
                if (item.category === 'water') {
                  assetPayload.customAttributes.contractorWaterLevel =
                    item.subCategory;
                }
                if (item.category === 'building works') {
                  assetPayload.customAttributes.contractorBuildingLevel =
                    item.subCategory;
                }

                if (item.category === 'mechanical') {
                  assetPayload.customAttributes.contractorMechanicalLevel =
                    item.subCategory;
                }
                if (item.category === 'roads and other civil works') {
                  assetPayload.customAttributes.contractorRoadsLevel =
                    item.subCategory;
                }
              }
            );
          }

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

          toast.error('Unable to Verify User');
          setIsApproving(false);
        }
      } else {
        try {
          await axios.patch(
            `${process.env.NEXT_PUBLIC_BASE_URL}/assets/${userDetails.metadata.assetId}`,

            {
              customAttributes: {
                active: true,
              },
            },
            {
              headers: {
                Authorization: process.env.NEXT_PUBLIC_SECRET_AUTH_TOKEN,
              },
            }
          );
          setIsApproving(false);
          router.refresh();

          await axios.patch(
            `${process.env.NEXT_PUBLIC_BASE_URL}/users/${userId}`,

            {
              metadata: {
                approvalStatus: 'approved',
              },
            },
            {
              headers: {
                Authorization: process.env.NEXT_PUBLIC_SECRET_AUTH_TOKEN,
              },
            }
          );
          setIsApproving(false);
          router.refresh();

          toast.success('User Approved Successfully!');
        } catch (error) {
          setIsApproving(false);

          console.error('Error unverifying user', error);
          toast.error('Unable to unverify user please try again later');
        }
      }
  };

  const contractor = pathname.includes('contractor');
  const isAdmin = pathname.includes('admin');
  const isCustomer =
    pathname.includes('individual') || pathname.includes('organization');

  const contractorCategories =
    userDetails?.metadata?.categoriesTable
      ?.map(
        (item: { category: string }) =>
          item.category.charAt(0).toUpperCase() + item.category.slice(1)
      )
      .join(',') || ''; // Use fallback to an empty string if undefined.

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
    'Contact Person First Name': userDetails.firstname || null,
    'Contact Person Last Name': userDetails.lastname || null,
    'Business Registration': userDetails.metadata.businessRegistration || null,
    'Company Profile': userDetails.metadata.companyProfile || null,
    CV: userDetails.metadata.cv || null,
    'KRA Pin': userDetails.metadata.kraPin || null,
    'ID/Passport': userDetails.metadata.idPic || null,
    'Business Registration Certificate': userDetails.metadata.regNo || null,
    'ID/Passport Front': userDetails.metadata.idPicFront || null,
    'ID/Passport Back': userDetails.metadata.idPicBack || null,
    'Registration Certificates': userDetails.metadata.regCert || null,
    'Resume/CV': userDetails.metadata.cv || null,
    'Business Permit': userDetails.metadata.businessPermit || null,
    'Pin Certificate': userDetails.metadata.pin || null,
  };

  const customerType = userDetails?.metadata.type;
  const userType = userDetails?.metadata.type;

  const userRole = userDetails.metadata.role;
  const spRole = userDetails.metadata.role;

  const approvalStatus = userDetails.metadata.approvalStatus;

  // Choose the correct personalKeys based on customerType
  const firstTileKeys =
    customerType === 'organization'
      ? orgCompanyDetailsKeys
      : userRole === 'contractor'
        ? organizationFirstTileKeys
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
              : uploadsKeys;

  const uploads = splitData(data, uploadsKeys);
  const personalDetails: any = splitData(data, firstTileKeys);

  const firstTileDetails: any = splitData(data, firstTileKeys);

  const contactPersonDetails: any = splitData(
    data,
    contractorContactPersonKeys
  );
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

          {(userType === 'individual' ||
            spRole === 'professional' ||
            spRole === 'contractor' ||
            spRole === 'fundi') && (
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

          {/* contractor contact person details */}

          <Tab.ListItem>Uploads</Tab.ListItem>

          {/* Previous work attachments tab */}
          {spRole === 'fundi' && <Tab.ListItem>Fundi Evaluation</Tab.ListItem>}
          {spRole === 'contractor' && (
            <Tab.ListItem>Contractor Categories</Tab.ListItem>
          )}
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
                        : 'Personal Details'}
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
                      onClick={verifyUser}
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

                {isAdmin &&
                  userDetails.metadata.approvalStatus === 'approved' && (
                    <Button
                      onClick={() => unverifyUser(userDetails.id)}
                      as="span"
                      className="mt-6 h-[38px] cursor-pointer shadow md:h-10"
                    >
                      {isApproving ? (
                        <Loader size="sm" /> // Display loader when approving
                      ) : (
                        'Unverify'
                      )}
                    </Button>
                  )}
              </div>
            </div>
          </Tab.Panel>

          {(userType === 'individual' ||
            spRole === 'fundi' ||
            spRole === 'professional' ||
            spRole === 'contractor') && (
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
          {/* Previous Work Attachments Panel */}

          {spRole === 'fundi' && (
            <Tab.Panel>
              <div className="relative mb-4 mt-4 rounded-lg border border-muted bg-gray-0 px-2 pb-10 pt-6 shadow-md dark:bg-gray-50 sm:rounded-sm lg:rounded-xl xl:rounded-2xl">
                <h2 className="mb-4 text-lg font-semibold text-gray-700">
                  Evaluation Form
                </h2>

                <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
                  <div className="rounded-lg border bg-gray-50 p-4 shadow-sm">
                    <h3 className="text-sm font-medium text-gray-600">
                      Have you done any major works in the construction
                      industry?
                    </h3>
                    <p className="mt-1 text-base font-light text-gray-900">
                      {userDetails.metadata.question1 || 'N/A'}
                    </p>
                  </div>

                  <div className="rounded-lg border bg-gray-50 p-4 shadow-sm">
                    <h3 className="text-sm font-medium text-gray-600">
                      State the materials that you have been using mostly for
                      your jobs
                    </h3>
                    <p className="mt-1 text-base font-light text-gray-900">
                      {userDetails.metadata.question2 || 'N/A'}
                    </p>
                  </div>

                  <div className="rounded-lg border bg-gray-50 p-4 shadow-sm">
                    <h3 className="text-sm font-medium text-gray-600">
                      Name essential equipment that you have been using for your
                      job
                    </h3>
                    <p className="mt-1 text-base font-light text-gray-900">
                      {userDetails.metadata.question3 || 'N/A'}
                    </p>
                  </div>

                  <div className="rounded-lg border bg-gray-50 p-4 shadow-sm">
                    <h3 className="text-sm font-medium text-gray-600">
                      How do you always formulate your quotations?
                    </h3>
                    <p className="mt-1 text-base  font-light text-gray-900">
                      {userDetails.metadata.question4 || 'N/A'}
                    </p>
                  </div>
                </div>
              </div>

              <ViewPreviousWorkAttachments
                attachments={structuredAttachments}
              />
            </Tab.Panel>
          )}

          {spRole === 'contractor' && (
            <Tab.Panel>
              <ContractorCategories
                attachments={structuredCategoriesAttachments}
              />
            </Tab.Panel>
          )}
        </Tab.Panels>
      </Tab>
    </div>
  );
}
