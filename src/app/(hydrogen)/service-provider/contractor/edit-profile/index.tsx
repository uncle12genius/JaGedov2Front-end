'use client';

import { motion } from 'framer-motion';
import { Input, Loader } from 'rizzui';
import {
  ContractorProfileSchema,
  contractorProfileSchema,
} from '@/utils/validators/custom-profile.schema';
import { SubmitHandler, Controller } from 'react-hook-form';
import CustomMultiStepForm from '@/app/shared/custom-multi-step';
import dynamic from 'next/dynamic';
import { signIn, useSession } from 'next-auth/react';
import { useRouter } from 'next/navigation';
import axios, { BASE_URL } from '@/lib/axios';

// import Link from 'next/link';
import {
  contractorInitialValues,
  contractorProfileSteps,
  category,
  subCategory,
} from '@/app/shared/service-provider/profile/create-profile/contractor/data';
import {
  county,
  subCounty,
} from '@/app/shared/custom-sign-up/fundi-fields/data';

// import { useRouter } from 'next/navigation';
import CategoriesTable from '@/app/shared/service-provider/profile/create-profile/contractor/categories-table';
import { useState } from 'react';
import { counties } from '@/data/counties';
import { routes } from '@/config/routes';
import UploadButton from '@/app/shared/upload-button/upload-btn';
import { ContractorUploadType } from '@/types';
// import { routes } from '@/config/routes';

// dynamic import Select component from rizzui
const Select = dynamic(() => import('rizzui').then((mod) => mod.Select), {
  ssr: false,
  loading: () => (
    <div className="grid h-10 place-content-center">
      <Loader variant="spinner" />
    </div>
  ),
});

export default function EditHardwareProfileForm({
  userDetails,
}: {
  userDetails?: any;
}) {
  const router = useRouter();

  const { data: session } = useSession();
  const [loading, setLoading] = useState(false);

  interface CustomAttributes {
    contractorCategories: string[];
    [key: string]: any;
  }

  interface AssetPayload {
    customAttributes: CustomAttributes;
    metadata: any;
  }

  const customerType = session?.user.metadata.type;
  const contractorProfileSchema: ContractorProfileSchema = {
    // accountVerification: userDetails.metadata.accountVerification || '',
    // category: userDetails.metadata.category || '',
    county: userDetails.metadata.county || '',
    subCounty: userDetails.metadata.subCounty || '',
    estate: userDetails.metadata.estate || '',
    email: userDetails.email || '',
    phone: userDetails.metadata.phone || '',
    companyName: userDetails.metadata.companyName || '',
    companyNumber: userDetails.metadata.companyNumber || '',
    categoriesTable: userDetails.metadata.categoriesTable || [],
    country: '',
    organizationName: userDetails.metadata.organizationName || '',
    accountVerification: '',
    firstName: userDetails.firstname || '',
    lastName: userDetails.lastname || '',
  };
  // const router = useRouter()

  const [subCounty, setSubCounty] = useState<string>(
    userDetails.metadata.subCounty || ''
  );

  const [selectedCounty, setSelectedCounty] = useState<
    keyof typeof counties | ''
  >('');

  const subCountyOptions = selectedCounty
    ? counties[selectedCounty]?.map((subCounty: any) => ({
        label: subCounty,
        value: subCounty.toLowerCase().replace(/\s+/g, '-'),
      }))
    : [];

  const [uploads, setUploads] = useState<
    Record<ContractorUploadType, string | null>
  >({
    pinUpload: null,
    idUpload: null,
    certificate: null,
    ncaLicenceUpload: null,
    companyProfileUpload: null,
    businessRegistration: null,
    businessPermit: null,
  });

  const handleUpload = (type: ContractorUploadType, url: string) => {
    setUploads((prevUploads) => ({
      ...prevUploads,
      [type]: url,
    }));
  };

  // submit handler
  const onSubmit: SubmitHandler<ContractorProfileSchema> = async (data, e) => {
    setLoading(true);
    if (e !== undefined) {
      e.preventDefault();
    }

    try {
      // Prepare the data to be sent to the API
      const updateData = {
        firstname: data.firstName,
        lastname: data.lastName,
        email: data.email,

        metadata: {
          county: data.county,
          organizationName: data.organizationName,
          companyName: data.companyName,
          subCounty: data.subCounty,
          estate: data.estate,
          phone: data.phone,
          companyNumber: data.companyNumber,
          categoriesTable: data.categoriesTable,
          ...(uploads.pinUpload ? { pin: uploads.pinUpload } : {}),
          ...(uploads.idUpload ? { id: uploads.idUpload } : {}),
          ...(uploads.ncaLicenceUpload
            ? { ncaLicence: uploads.ncaLicenceUpload }
            : {}),
          ...(uploads.companyProfileUpload
            ? { companyProfile: uploads.companyProfileUpload }
            : {}),
          ...(uploads.certificate ? { certificates: uploads.certificate } : {}),
          ...(uploads.businessRegistration
            ? { businessRegistration: uploads.businessRegistration }
            : {}),

          ...(uploads.businessPermit
            ? { businessPermit: uploads.businessPermit }
            : {}),
        },
      };

      // Fetch additional user details
      const userDetailsRes = await axios.patch(
        `${BASE_URL}/users/${userDetails.id}`,
        updateData,
        {
          headers: {
            Authorization: process.env.NEXT_PUBLIC_SECRET_AUTH_TOKEN,
          },
        }
      );

      // Handle the response or redirect after successful update
      if (userDetailsRes) {
        setLoading(false);

        const updatedUser = userDetailsRes.data;

        if (updatedUser.metadata.assetId) {
          const assetUpdateData: AssetPayload = {
            customAttributes: {
              contractorCategories:
                userDetailsRes.data?.metadata?.categoriesTable?.map(
                  (item: { category: string }) =>
                    item.category.charAt(0).toUpperCase() +
                    item.category.slice(1).toLowerCase()
                ) || [],

              estate: updatedUser.metadata.estate,
              email: updatedUser.metadata.email,
              phone: updatedUser.metadata.phone,
              subcounty: updatedUser.metadata.subCounty,
              county: updatedUser.metadata.county,
              contractor: updatedUser.metadata.contractor,
              level: updatedUser.metadata.level,
            },
            metadata: {
              firstName: updatedUser.fistname,
              lastName: updatedUser.lastname,
              ...updatedUser.metadata,
            },
          };

          if (Array.isArray(userDetails.metadata.categoriesTable)) {
            // Only iterate if categoriesTable is an array
            userDetails.metadata.categoriesTable.forEach(
              (item: { category: string; subCategory: any }) => {
                // Dynamically assign the level based on the category
                if (item.category === 'electrical') {
                  assetUpdateData.customAttributes.contractorElectricalLevel =
                    item.subCategory;
                }
                if (item.category === 'water') {
                  assetUpdateData.customAttributes.contractorWaterLevel =
                    item.subCategory;
                }
                if (item.category === 'building works') {
                  assetUpdateData.customAttributes.contractorBuildingLevel =
                    item.subCategory;
                }

                if (item.category === 'mechanical') {
                  assetUpdateData.customAttributes.contractorMechanicalLevel =
                    item.subCategory;
                }
                if (item.category === 'roads and other civil works') {
                  assetUpdateData.customAttributes.contractorRoadsLevel =
                    item.subCategory;
                }
              }
            );
          }

          await axios.patch(
            `${BASE_URL}/assets/${updatedUser.metadata.assetId}`,
            assetUpdateData,
            {
              headers: {
                Authorization: process.env.NEXT_PUBLIC_SECRET_AUTH_TOKEN,
              },
            }
          );
        } else {
          console.log('Asset ID is missing. Skipping asset update.');
        }

        // Refresh the session data
        router.refresh();
        router.push(routes.serviceProvider.contractor.ViewContractorProfile);
        // router.push('/service-provider/fundi/profile');
      }
    } catch (error) {
      console.error('Failed to update user details:', error);
      setLoading(false);

      // Optionally, handle the error (e.g., show a notification)
    }
  };

  const onSubmit1 = async (data: any) => {
    // console.log(data);
  };

  return (
    <>
      <CustomMultiStepForm<ContractorProfileSchema>
        // validationSchema={contractorProfileSchema}
        onSubmit={onSubmit}
        useFormProps={{
          mode: 'onChange',
          defaultValues: contractorProfileSchema,
        }}
        steps={contractorProfileSteps}
        loading={loading}
      >
        {(
          { register, formState: { errors }, control, getValues, setValue },
          currentStep,
          delta
        ) => (
          <>
            {/* Step 1 */}
            {currentStep === 0 && (
              <motion.div
                initial={{ x: delta >= 0 ? '50%' : '-50%', opacity: 0 }}
                animate={{ x: 0, opacity: 1 }}
                transition={{ duration: 0.3, ease: 'easeInOut' }}
              >
                {/* Title and description */}
                <div className="col-span-full pb-10 @4xl:col-span-4">
                  <h4 className="text-base font-medium">Personal Details</h4>
                  <p className="mt-2">Provide your personal details.</p>
                </div>

                {/* Inputs */}
                <div className="grid grid-cols-1 gap-4 md:grid-cols-3">
                  <Input
                    placeholder="Organization Name"
                    label="Organization Name"
                    size="lg"
                    inputClassName="text-sm"
                    {...register('organizationName')}
                    error={errors.organizationName?.message}
                    className="[&>label>span]:font-medium"
                  />

                  <Input
                    placeholder="Contact Person First Name"
                    label="Contact Person First Name"
                    size="lg"
                    inputClassName="text-sm"
                    {...register('firstName')}
                    error={errors.firstName?.message}
                    className="[&>label>span]:font-medium"
                  />
                  <Input
                    placeholder="Contact Person Last Name"
                    label="Contact Person Last Name"
                    size="lg"
                    inputClassName="text-sm"
                    {...register('lastName')}
                    error={errors.lastName?.message}
                    className="[&>label>span]:font-medium"
                  />
                  {/* <Input
                    placeholder="National Id"
                    label="National Id"
                    size="lg"
                    inputClassName="text-sm"
                    {...register('idNo')}
                    error={errors.idNo?.message}
                    className="[&>label>span]:font-medium"
                  /> */}

                  <Input
                    type="email"
                    placeholder="Email Address"
                    label="Email Address"
                    size="lg"
                    inputClassName="text-sm"
                    {...register('email')}
                    error={errors.email?.message}
                    className="[&>label>span]:font-medium"
                  />

                  {/* <Input
                    placeholder="Registration Number"
                    label="Registration Number"
                    size="lg"
                    inputClassName="text-sm"
                    {...register('registrationNumber')}
                    error={errors.registrationNumber?.message}
                    className="[&>label>span]:font-medium"
                  /> */}

                  <Input
                    placeholder="Phone Number"
                    label="Phone Number"
                    size="lg"
                    inputClassName="text-sm"
                    {...register('phone')}
                    error={errors.phone?.message}
                    className="[&>label>span]:font-medium"
                  />

                  <Controller
                    control={control}
                    name="county"
                    render={({ field: { value, onChange } }) => (
                      <Select
                        dropdownClassName="!z-10"
                        inPortal={false}
                        placeholder="County/State"
                        label="County/State"
                        size="lg"
                        selectClassName="font-medium text-sm"
                        optionClassName=""
                        options={county}
                        onChange={(selectedValue) => {
                          onChange(selectedValue);
                          // Update selectedCounty with the corresponding label
                          const selectedCountyLabel = county.find(
                            (county) => county.value === selectedValue
                          )?.label as keyof typeof counties;

                          setSelectedCounty(selectedCountyLabel);

                          // Reset the subCounty value when a different county is selected
                          setValue('subCounty', '');
                          setSubCounty(''); // Clear the local subCounty state as well
                        }}
                        value={value}
                        className=""
                        getOptionValue={(option) => option.value}
                        displayValue={(selected) =>
                          county?.find((r) => r.value === selected)?.label ?? ''
                        }
                        error={errors?.county?.message as string}
                      />
                    )}
                  />

                  <Controller
                    control={control}
                    name="subCounty"
                    render={({ field: { value, onChange } }) => (
                      <Select
                        dropdownClassName="!z-10"
                        inPortal={false}
                        placeholder="Sub-County/Area"
                        label="Sub-County/Area"
                        size="lg"
                        selectClassName="font-medium text-sm"
                        options={subCountyOptions}
                        onChange={(selectedOption) => {
                          // Ensure selectedOption is typed properly
                          const selectedValue = (
                            selectedOption as { label: string; value: string }
                          ).value;
                          onChange(selectedValue);
                          setSubCounty(selectedValue); // Update state with the value only
                        }}
                        value={subCounty || value} // Use state or form value
                        error={errors?.subCounty?.message as string}
                        disabled={!selectedCounty}
                      />
                    )}
                  />

                  <Input
                    placeholder="Village/Estate"
                    label="Village/Estate"
                    size="lg"
                    inputClassName="text-sm"
                    {...register('estate')}
                    error={errors.estate?.message}
                    className="flex-grow [&>label>span]:font-medium"
                  />
                </div>
              </motion.div>
            )}

            {/* Step 2 */}
            {currentStep === 1 && (
              <motion.div
                initial={{ x: delta >= 0 ? '50%' : '-50%', opacity: 0 }}
                animate={{ x: 0, opacity: 1 }}
                transition={{ duration: 0.3, ease: 'easeInOut' }}
              >
                {/* Title and description */}
                <div className="col-span-full pb-10 @4xl:col-span-4">
                  <h4 className="text-base font-medium">Required Details</h4>
                  <p className="mt-2">Please provide required details</p>
                </div>

                {/* Inputs */}
                <div className="grid grid-cols-1 gap-4 md:grid-cols-3">
                  <div>
                    <label className="mb-4" htmlFor="Pin Number">
                      Pin Certificate
                    </label>
                    <UploadButton
                      userId={userDetails.id}
                      labelText="pinNo"
                      htmlFor="pinNo"
                      onUploadSuccess={(url) => handleUpload('pinUpload', url)}
                    />
                  </div>

                  <div>
                    <label className="mb-4" htmlFor="Registration No.">
                      Company Profile
                    </label>
                    <UploadButton
                      userId={userDetails.id}
                      labelText="companyProfile"
                      htmlFor="companyProfile"
                      onUploadSuccess={(url) =>
                        handleUpload('companyProfileUpload', url)
                      }
                    />
                  </div>
                  {/* </div> */}

                  <div>
                    <label className="mb-4" htmlFor="Business registration.">
                      Business Registration
                    </label>
                    <UploadButton
                      userId={userDetails.id}
                      labelText="businessRegistration"
                      htmlFor="businessRegistration"
                      onUploadSuccess={(url) =>
                        handleUpload('businessRegistration', url)
                      }
                    />
                  </div>

                  <div>
                    <label className="mb-4" htmlFor="Business Permit">
                      Business Permit
                    </label>
                    <UploadButton
                      userId={userDetails.id}
                      labelText="Business Permit"
                      htmlFor="Business Permit"
                      onUploadSuccess={(url) =>
                        handleUpload('businessPermit', url)
                      }
                    />
                  </div>
                </div>
                {/* </div> */}
              </motion.div>
            )}

            {/* Step 3 */}
            {currentStep === 2 && (
              <motion.div
                initial={{ x: delta >= 0 ? '50%' : '-50%', opacity: 0 }}
                animate={{ x: 0, opacity: 1 }}
                transition={{ duration: 0.3, ease: 'easeInOut' }}
              >
                {/* Title and description */}
                <div className="col-span-full pb-10 @4xl:col-span-4">
                  <h4 className="text-base font-medium">NCA Category</h4>
                  <p className="mt-2">Add one or more</p>
                </div>

                {/* Inputs */}
                <div>
                  <CategoriesTable />
                </div>
              </motion.div>
            )}
          </>
        )}
      </CustomMultiStepForm>
    </>
  );
}
