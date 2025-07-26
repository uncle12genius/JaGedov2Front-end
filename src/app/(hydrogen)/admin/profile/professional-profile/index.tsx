'use client';

import { motion } from 'framer-motion';
import { Input, Loader } from 'rizzui';
import {
  AdminProfessionalProfileSchema,
  adminProfessionalProfileSchema,
} from '@/utils/validators/custom-profile.schema';
import { SubmitHandler, Controller } from 'react-hook-form';
import CustomMultiStepForm from '@/app/shared/custom-multi-step';
import dynamic from 'next/dynamic';
import { signOut, useSession } from 'next-auth/react';
// import Link from 'next/link';
import {
  professionalProfileSteps,
  level,
  years,
  field,
} from '@/app/shared/service-provider/profile/create-profile/professional/data';
import { county } from '@/app/shared/custom-sign-up/customer-fields/data';
import { usePathname, useRouter } from 'next/navigation';
import { routes } from '@/config/routes';
import { useState } from 'react';
import axios, { BASE_URL } from '@/lib/axios';
import toast from 'react-hot-toast';
import { UploadType } from '@/types';
import UploadButton from '@/app/shared/upload-button/upload-btn';
import { counties } from '@/data/counties';
import ProfessionalWorkAttachments from '@/app/shared/uploading-images/professional-work-attachments';
import { serviceProviderCategories } from '@/data/sp-categories';
import { useUrls } from '@/app/context/urlsContext';

// dynamic import Select component from rizzui
const Select = dynamic(() => import('rizzui').then((mod) => mod.Select), {
  ssr: false,
  loading: () => (
    <div className="grid h-10 place-content-center">
      <Loader variant="spinner" />
    </div>
  ),
});

export default function AdminCreateProfessionalProfileForm({
  userDetails,
}: {
  userDetails: any;
}) {
  const [uploads, setUploads] = useState<Record<UploadType, string | null>>({
    cv: null,
    idUploadFront: null,
    idUploadBack: null,
    certificates: null,
    registrationUpload: null,
  });

  const [previousWorkAttachments, setPreviousWorkAttachments] = useState<
    string[]
  >([]);

  // Generic handler function
  const handleUpload = (type: UploadType, url: string) => {
    setUploads((prevUploads) => ({
      ...prevUploads,
      [type]: url,
    }));
  };

  const professionalCategory = serviceProviderCategories.Professionals.map(
    (professional) => ({
      label: professional,
      value: professional.toLowerCase().replace(/ /g, '-'),
    })
  );

  const professionalInitialValues: AdminProfessionalProfileSchema = {
    firstName: userDetails.firstname,
    lastName: userDetails.lastname,
    email: userDetails.metadata.email,
    phoneNo: userDetails.metadata.phone,
    county: userDetails.metadata.county,
    subCounty: userDetails.metadata.subCounty,
    estate: userDetails.metadata.estate,
    profession: userDetails.metadata.profession,
    level: '',
    years: '',
    idPic: '',
    kcse: '',
    degree: '',
    registrationCertificate: '',
    resume: '',
    portfolio: '',
    pinCertificate: '',
    taxCompliance: '',
    idNo: userDetails.metadata.idNo,
    gender: userDetails.metadata.gender,
    previousWorkAttachments: [],
  };

  const router = useRouter();
  const [loading, setLoading] = useState(false); // Add loading state

  const pathname = usePathname();

  const { data: session } = useSession();

  const customerType = session?.user.metadata.type;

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
  const onSubmit: SubmitHandler<AdminProfessionalProfileSchema> = async (
    data
  ) => {
    setLoading(true); // Set loading to true
    try {
      // Prepare the data to be sent to the API
      const updateData = {
        firstname: data.firstName,
        lastname: data.lastName,
        email: data.email,
        metadata: {
          firstName: data.firstName,
          lastName: data.lastName,
          county: data.county,
          subCounty: data.subCounty,
          profession: data.profession,
          estate: data.estate,
          ...(uploads.cv ? { cv: uploads.cv } : {}),

          ...(uploads.idUploadFront
            ? { idPicFront: uploads.idUploadFront }
            : {}),
          ...(uploads.idUploadBack ? { idPicBack: uploads.idUploadBack } : {}),
          ...(uploads.registrationUpload
            ? { regCert: uploads.registrationUpload }
            : {}),
          ...(uploads.certificates
            ? { certificates: uploads.certificates }
            : {}),
          phone: data.phoneNo,
          level: data.level,
          years: data.years,
          gender: data.gender,
          resume: data.resume,
          previousWorkAttachments: data.previousWorkAttachments,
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

      // If the user profile update is successful
      if (userDetailsRes) {
        const updatedUser = userDetailsRes.data;
        if (updatedUser.metadata.assetId) {
          const assetUpdateData = {
            customAttributes: {
              estate: updatedUser.metadata.estate,
              email: updatedUser.metadata.email,
              phone: updatedUser.metadata.phone,
              subcounty: updatedUser.metadata.subCounty,
              county: updatedUser.metadata.county,
              profession: updatedUser.metadata.profession,
              level: updatedUser.metadata.level,
            },
            metadata: {
              firstName: updatedUser.firstName,
              lastName: updatedUser.lastName,
              ...updatedUser.metadata,
            },
          };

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
          // console.log('Asset ID is missing. Skipping asset update.');
        }

        // Refresh and redirect after successful profile update
        router.refresh();
        // Determine the redirection based on the pathname
        toast.success('professional details updated successfully!');
        router.push(
          `${routes.admin.editProfessionalProfile}?id=${userDetails.id}`
        );
      }
    } catch (error: any) {
      toast.error('Failed to update user details:', error);
      // Optionally, handle the error (e.g., show a notification)
    } finally {
      setLoading(false); // Set loading to false
    }
  };

  return (
    <>
      <CustomMultiStepForm<AdminProfessionalProfileSchema>
        validationSchema={adminProfessionalProfileSchema}
        onSubmit={onSubmit}
        useFormProps={{
          mode: 'onChange',
          defaultValues: professionalInitialValues,
        }}
        steps={professionalProfileSteps}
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
                    placeholder="First Name"
                    label="First Name"
                    size="lg"
                    inputClassName="text-sm"
                    {...register('firstName')}
                    error={errors.firstName?.message}
                    className="[&>label>span]:font-medium"
                  />

                  <Input
                    placeholder="Last Name"
                    label="Last Name"
                    size="lg"
                    inputClassName="text-sm"
                    {...register('lastName')}
                    error={errors.lastName?.message}
                    className="[&>label>span]:font-medium"
                  />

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

                  <Input
                    placeholder="Phone Number"
                    label="Phone Number"
                    size="lg"
                    inputClassName="text-sm"
                    {...register('phoneNo')}
                    error={errors.phoneNo?.message}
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
                    placeholder="Estate"
                    label="Estate"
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
                  <Controller
                    control={control}
                    name="profession"
                    render={({ field: { value, onChange } }) => (
                      <Select
                        dropdownClassName="!z-10"
                        inPortal={true}
                        placeholder="Select Category"
                        label="Profession"
                        size="lg"
                        selectClassName="font-medium text-sm"
                        optionClassName=""
                        options={professionalCategory}
                        onChange={onChange}
                        value={value}
                        className=""
                        getOptionValue={(option) => option.value}
                        displayValue={(selected) =>
                          professionalCategory?.find(
                            (r: { value: unknown }) => r.value === selected
                          )?.label ?? ''
                        }
                        error={errors?.profession?.message as string}
                      />
                    )}
                  />

                  <Controller
                    control={control}
                    name="level"
                    render={({ field: { value, onChange } }) => (
                      <Select
                        dropdownClassName="!z-10"
                        inPortal={false}
                        placeholder="Select level/class"
                        label="Level/Class*"
                        size="lg"
                        selectClassName="font-medium text-sm"
                        optionClassName=""
                        options={level}
                        onChange={onChange}
                        value={value}
                        className=""
                        getOptionValue={(option) => option.value}
                        displayValue={(selected) =>
                          level?.find((r) => r.value === selected)?.label ?? ''
                        }
                        error={errors?.level?.message as string}
                      />
                    )}
                  />

                  <Controller
                    control={control}
                    name="years"
                    render={({ field: { value, onChange } }) => (
                      <Select
                        dropdownClassName="!z-10"
                        inPortal={false}
                        placeholder="Select years of experience"
                        label="Years of experience *"
                        size="lg"
                        selectClassName="font-medium text-sm"
                        optionClassName=""
                        options={years}
                        onChange={onChange}
                        value={value}
                        className=""
                        getOptionValue={(option) => option.value}
                        displayValue={(selected) =>
                          years?.find((r) => r.value === selected)?.label ?? ''
                        }
                        error={errors?.years?.message as string}
                      />
                    )}
                  />

                  {/* </div> */}

                  {/* <div className="flex"> */}
                  {/* <div> */}

                  <div>
                    <label className="mb-4" htmlFor="Id Upload Front">
                      Id/Passport Front
                    </label>
                    <UploadButton
                      userId={userDetails.id}
                      labelText="idUploadFront"
                      htmlFor="idUploadFront"
                      onUploadSuccess={(url) =>
                        handleUpload('idUploadFront', url)
                      }
                    />
                  </div>

                  <div>
                    <label className="mb-4" htmlFor="Id Upload Back">
                      Id/Passport Back
                    </label>
                    <UploadButton
                      userId={userDetails.id}
                      labelText="idUploadBack"
                      htmlFor="idUploadBack"
                      onUploadSuccess={(url) =>
                        handleUpload('idUploadBack', url)
                      }
                    />
                  </div>

                  <div>
                    <label className="mb-4" htmlFor="CV">
                      CV
                    </label>
                    <UploadButton
                      userId={userDetails.id}
                      labelText="cv"
                      htmlFor="cv"
                      onUploadSuccess={(url) => handleUpload('cv', url)}
                    />
                  </div>
                  <div>
                    <label className="mb-4" htmlFor="Certificates">
                      Certificates
                    </label>
                    <UploadButton
                      userId={userDetails.id}
                      labelText="certificates"
                      htmlFor="certificates"
                      onUploadSuccess={(url) =>
                        handleUpload('certificates', url)
                      }
                    />
                  </div>
                  <div>
                    <label className="mb-4" htmlFor="Certificates">
                      Registration Certificate
                    </label>
                    <UploadButton
                      userId={userDetails.id}
                      labelText="registrationUpload"
                      htmlFor="registrationUpload"
                      onUploadSuccess={(url) =>
                        handleUpload('registrationUpload', url)
                      }
                    />
                  </div>
                  {/* </div> */}

                  {/* <div>
                    <label className="mb-4" htmlFor="ncaCard.">
                      NCA License
                    </label>
                    <UploadButton
                      userId={userDetails.id}
                      labelText="ncaCard"
                      htmlFor="ncaCard"
                      onUploadSuccess={(url) =>
                        handleUpload('ncaLicenceUpload', url)
                      }
                    />
                  </div> */}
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
                  <h4 className="text-base font-medium">
                    Previous Work Attachments
                  </h4>
                  <p className="mt-2">Please provide required details</p>
                </div>

                {/* Inputs */}
                <div className="col-span-full gap-4 md:grid-cols-3">
                  <div className="mt-12">
                    <p className="mb-1 font-medium">
                      Please share with us 3 photos of your previous jobs
                    </p>

                    <ProfessionalWorkAttachments
                      previousWorkAttachments={previousWorkAttachments}
                      setPreviousWorkAttachments={setPreviousWorkAttachments}
                    />
                  </div>
                </div>
                {/* </div> */}
              </motion.div>
            )}
          </>
        )}
      </CustomMultiStepForm>
    </>
  );
}
