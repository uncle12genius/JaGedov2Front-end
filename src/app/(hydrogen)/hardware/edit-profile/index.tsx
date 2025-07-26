'use client';

import { motion } from 'framer-motion';
import { Input, Loader } from 'rizzui';
import {
  ContractorProfileSchema,
  contractorProfileSchema,
  HardwareProfileSchema,
} from '@/utils/validators/custom-profile.schema';
import { SubmitHandler, Controller } from 'react-hook-form';
import CustomMultiStepForm from '@/app/shared/custom-multi-step';
import dynamic from 'next/dynamic';
import { signIn, signOut, useSession } from 'next-auth/react';
import { useRouter } from 'next/navigation';
import axios, { BASE_URL } from '@/lib/axios';

// import Link from 'next/link';
import {
  contractorInitialValues,
  contractorProfileSteps,
  category,
  subCategory,
  hardwareProfileSteps,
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
import { ContractorUploadType, HardwareUploadType } from '@/types';
import toast from 'react-hot-toast';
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

  const [uploads, setUploads] = useState<
    Record<HardwareUploadType, string | null>
  >({
    certificateOfIncorporation: null,
    kraPIN: null,
    businessPermit: null,
  });

  const handleUpload = (type: HardwareUploadType, url: string) => {
    setUploads((prevUploads) => ({
      ...prevUploads,
      [type]: url,
    }));
  };


  const customerType = session?.user.metadata.type;
  const hardwareProfileSchema: HardwareProfileSchema = {
    // accountVerification: userDetails.metadata.accountVerification || '',
    // category: userDetails.metadata.category || '',
    county: userDetails.metadata.county || '',
    subCounty: userDetails.metadata.subCounty || '',
    estate: userDetails.metadata.estate || '',
    email: userDetails.email || '',
    phone: userDetails.metadata.phone || '',
    organizationName: userDetails.metadata.organizationName || '',
    category: userDetails.metadata.category || '',
    country: userDetails.metadata.country || '',
    accountVerification: userDetails.metadata.category || '',
    hardwareName: userDetails.metadata.hardwareName || '',
    businessName: userDetails.metadata.hardwareName || '',
    firstName: userDetails.metadata.firstName || '',
    lastName: userDetails.metadata.lastName || '',
    contactEmail: userDetails.metadata.email || ''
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


  // submit handler
  const onSubmit: SubmitHandler<HardwareProfileSchema> = async (data, e) => {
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
        // phone: data.phone,

        metadata: {
          approvalStatus: 'pending',
          organizationName: data.organizationName,
          profileCreated: true,
          county: data.county,
          subCounty: data.subCounty,
          estate: data.estate,
          phone: data.phone,
          ...(uploads.businessPermit ? { businessPermit: uploads.businessPermit } : {}),
          ...(uploads.kraPIN ? { kraPIN: uploads.kraPIN } : {}),
          ...(uploads.certificateOfIncorporation
            ? { certificateOfIncorporation: uploads.certificateOfIncorporation }
            : {}),
        }, // Add the pin from the form if applicable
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

      router.push(routes.hardwares.profile);
    } catch (error) {
      setLoading(false);

      console.error('Failed to update user details:', error);
      // Optionally, handle the error (e.g., show a notification)
    }

    // router.push()
  };

  return (
    <>
      <CustomMultiStepForm<HardwareProfileSchema>
        onSubmit={onSubmit}
        useFormProps={{
          mode: 'onChange',
          defaultValues: hardwareProfileSchema,
        }}
        steps={hardwareProfileSteps}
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
                  <h4 className="text-base font-medium">Hardware Details</h4>
                  <p className="mt-2">Provide your hardware details.</p>
                </div>

                {/* Inputs */}
                <div className="grid grid-cols-1 gap-4 md:grid-cols-3">
                  {/* <Input
                    placeholder="Category"
                    label="Category"
                    size="lg"
                    inputClassName="text-sm"
                    {...register('category')}
                    error={errors.category?.message}
                    className="[&>label>span]:font-medium"
                  /> */}

                  <Input
                    type="text"
                    placeholder="Hardware Name"
                    label="Hardware Name"
                    size="lg"
                    inputClassName="text-sm"
                    {...register('businessName')}
                    error={errors.businessName?.message}
                    className="[&>label>span]:font-medium"
                  />
                  {/* 
                  <Input
                    placeholder="Registration Number"
                    label="Registration Number"
                    size="lg"
                    inputClassName="text-sm"
                    {...register('email')}
                    error={errors.email?.message}
                    className="[&>label>span]:font-medium"
                  /> */}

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
                      // disabled={!selectedCounty}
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
                  <h4 className="text-base font-medium">Contact Person Details</h4>
                  <p className="mt-2">Please provide contact person details</p>
                </div>

                {/* Inputs */}
                <div className="grid grid-cols-1 gap-4 md:grid-cols-3">
                  <Input
                    placeholder="First Name"
                    label="First Name"
                    size="lg"
                    disabled={true}
                    inputClassName="text-sm"
                    {...register('firstName')}
                    error={errors.firstName?.message}
                    className="[&>label>span]:font-medium"
                  />
                  <Input
                    placeholder="Last Name"
                    label="Last Name"
                    size="lg"
                    disabled={true}
                    inputClassName="text-sm"
                    {...register('lastName')}
                    error={errors.lastName?.message}
                    className="[&>label>span]:font-medium"
                  />
                  <Input
                    placeholder=""
                    label="Phone Number"
                    size="lg"
                    inputClassName="text-sm"
                    {...register('phone')}
                    error={errors.phone?.message}
                    className="[&>label>span]:font-medium"
                  />
                  {/* <Input
                    placeholder="Phone Number"
                    label="Phone Number"
                    size="lg"
                    inputClassName="text-sm"
                    {...register('phone')}
                    error={errors.phone?.message}
                    className="[&>label>span]:font-medium"
                  /> */}
                  <Input
                    placeholder="Email Address"
                    label="Email Address"
                    size="lg"
                    inputClassName="text-sm"
                    {...register('email')}
                    error={errors.email?.message}
                    className="[&>label>span]:font-medium"
                  />

                </div>
              </motion.div>
            )}

            {/* Step 3 */}
            {currentStep === 2 && (
              <motion.div
                initial={{ x: delta >= 0 ? '50%' : '-50%', opacity: 0 }}
                animate={{ x: 0, opacity: 1 }}
                transition={{ duration: 0.3, ease: 'easeInOut' }}
              >
                <div className="col-span-full pb-10 @4xl:col-span-4">
                  <h4 className="text-base font-medium">Required Details</h4>
                  <p className="mt-2">Upload Required Details</p>
                </div>

                {/* Inputs */}
                <div>
                  <div>
                    <label className="mb-4" htmlFor="Pin Number">
                      Certificate of Incorporation
                    </label>
                    <UploadButton
                      userId={userDetails.id}
                      labelText="certificateOfIncorporation"
                      htmlFor="certificateOfIncorporation"
                      onUploadSuccess={(url) => handleUpload('certificateOfIncorporation', url)}
                    />
                  </div>

                  <div>
                    <label className="mb-4" htmlFor="Registration No.">
                      KRA PIN
                    </label>
                    <UploadButton
                      userId={userDetails.id}
                      labelText="kraPIN"
                      htmlFor="kraPIN"
                      onUploadSuccess={(url) =>
                        handleUpload('kraPIN', url)
                      }
                    />
                  </div>

                  <div>
                    <label className="mb-4" htmlFor="Single Business Permit.">
                      Single Business Permit
                    </label>
                    <UploadButton
                      userId={userDetails.id}
                      labelText="businessPermit"
                      htmlFor="businessPermit"
                      onUploadSuccess={(url) =>
                        handleUpload('businessPermit', url)
                      }
                    />
                  </div>
                </div>
              </motion.div>
            )}
          </>
        )}
      </CustomMultiStepForm>
    </>
  );
}
