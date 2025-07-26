'use client';

import { motion } from 'framer-motion';
import {
  Input,
  Loader,
  Password,
  Radio,
  RadioGroup,
  Text,
  Checkbox,
} from 'rizzui';
import {
  CustomerSignUpFormSchema,
  customerSignUpFormSchema,
} from '@/utils/validators/custom-signup.schema';
import { SubmitHandler, useForm, Controller } from 'react-hook-form';
import CustomMultiStepForm from '@/app/shared/custom-multi-step';
import dynamic from 'next/dynamic';
import Link from 'next/link';
import {
  customerInitialValues,
  customerSteps,
  type,
  gender,
  country,
  county,
  subCounty,
} from '@/app/shared/custom-sign-up/customer-fields/data';
import { useState } from 'react';
import axios from 'axios';
import { usePathname, useRouter } from 'next/navigation';
import { BASE_URL } from '@/lib/axios';
import { routes } from '@/config/routes';
import toast from 'react-hot-toast';
import { counties } from '@/data/counties';

// dynamic import Select component from rizzuid
const Select = dynamic(() => import('rizzui').then((mod) => mod.Select), {
  ssr: false,
  loading: () => (
    <div className="grid h-10 place-content-center">
      <Loader variant="spinner" />
    </div>
  ),
});

export default function CustomerSteps() {
  const [selectedCounty, setSelectedCounty] = useState<
    keyof typeof counties | ''
  >('');
  const [isEmailAvailable, setIsEmailAvailable] = useState<boolean | null>(
    null
  );

  const subCountyOptions = selectedCounty
    ? counties[selectedCounty]?.map((subCounty: any) => ({
      label: subCounty,
      value: subCounty.toLowerCase().replace(/\s+/g, '-'),
    }))
    : [];

  const debounce = (func: Function, delay: number) => {
    let timeoutId: NodeJS.Timeout;
    return (...args: any) => {
      if (timeoutId) clearTimeout(timeoutId);
      timeoutId = setTimeout(() => {
        func(...args);
      }, delay);
    };
  };

  const {
    register,
    formState: { errors },
    setError,
  } = useForm();

  const checkEmailAvailability = debounce(async (email: string) => {
    if (!email) {
      setIsEmailAvailable(true);
      return;
    }

    try {
      const response = await axios.get(
        `${process.env.NEXT_PUBLIC_BASE_URL}/users/check-availability?username=${email}`,
        {
          headers: {
            Authorization: `${process.env.NEXT_PUBLIC_SECRET_AUTH_TOKEN}`,
            'Content-Type': 'application/json',
            Accept: 'application/json',
          },
        }
      );
      const { available } = response.data;
      setIsEmailAvailable(available);

      if (!available) {
        // Set custom error in react-hook-form
        setError('email', {
          type: 'manual',
          message: 'Email is already taken',
        });
      } else {
        // Clear error if email becomes available
        setError('email', { type: 'manual', message: '' });
      }
    } catch (error) {
      console.error('Error checking email availability:', error);
      toast.error('Failed to check email availability');
    }
  }, 500); // 500ms debounce delay

  // Combine Zod validation error with custom error
  const emailError: any =
    errors.email?.message ||
    (isEmailAvailable === false ? 'Email is already taken' : '');

  const router = useRouter();
  const pathname = usePathname();

  const [selectedType, setSelectedType] = useState<string | undefined>();
  const [selectedGender, setSelectedGender] = useState<string | undefined>();
  const [loading, setLoading] = useState(false);

  // submit handler
  const onSubmit: SubmitHandler<CustomerSignUpFormSchema> = async (data, e) => {
    setLoading(true);
    e?.preventDefault();

    let filteredData = { ...data };

    if (filteredData.type === 'organization') {
      if (!filteredData.organizationName) {
        toast.error('Organization Name is required for organization type');
        setLoading(false);
        return;
      }

      if (selectedType === 'organization') {
        filteredData.firstName = filteredData.organizationName;
        filteredData.lastName = filteredData.organizationName;
        // added contact person details
        filteredData.contactPersonfirstName = filteredData.contactPersonfirstName;
        filteredData.contactPersonlastName = filteredData.contactPersonlastName;

        filteredData.gender = 'N/A';
      }
    }

    let postData = {
      displayName: filteredData.firstName,
      firstname: filteredData.firstName,
      lastname: filteredData.lastName,
      email: filteredData.email.toLocaleLowerCase(),
      description: 'customer',
      username: filteredData.email.toLocaleLowerCase(),
      password: filteredData.password,
      metadata: {
        role: 'customer',
        firstName: filteredData.firstName,
        contactPersonfirstName: filteredData.contactPersonfirstName,
        contactPersonlastName: filteredData.contactPersonlastName,
        type: filteredData.type,
        gender: filteredData.gender,
        phone: filteredData.phone,
        county: filteredData.county,
        subCounty: filteredData.subCounty,
        estate: filteredData.estate,
        otp: filteredData.accountVerification,
        organizationName:
          filteredData.type === 'organization'
            ? filteredData.organizationName
            : undefined,
      },
    };

    console.log("logging customer postData", postData);

    sessionStorage.setItem('postData', JSON.stringify(postData));

    const firstName = postData.firstname ?? '';
    router.push(
      `${routes.auth.otp4}?phone=${encodeURIComponent(
        filteredData.phone
      )}&otp=${encodeURIComponent(filteredData.accountVerification)}&email=${encodeURIComponent(
        filteredData.email
      )}&firstname=${encodeURIComponent(firstName)}`
    );
  };

  return (
    <>
      <CustomMultiStepForm<CustomerSignUpFormSchema>
        validationSchema={customerSignUpFormSchema}
        onSubmit={onSubmit}
        useFormProps={{
          mode: 'onChange',
          defaultValues: customerInitialValues,
        }}
        steps={customerSteps}
        loading={loading}
      >
        {(
          { register, watch, formState: { errors }, control },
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
                  <h4 className="text-base font-medium">
                    Personal Information
                  </h4>
                  <p className="mt-2">Provide your personal details.</p>
                </div>

                {/* Inputs */}
                <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
                  <Controller
                    control={control}
                    name="type"
                    render={({ field: { value, onChange } }) => (
                      <Select
                        dropdownClassName="!z-10"
                        inPortal={false}
                        placeholder="Select Type"
                        label={
                          <span>
                            Type <span style={{ color: 'red' }}>*</span>
                          </span>
                        }
                        size="lg"
                        selectClassName="font-medium text-sm"
                        options={type}
                        onChange={(val: any) => {
                          onChange(val);
                          setSelectedType(val);
                        }}
                        value={value}
                        getOptionValue={(option) => option.value}
                        displayValue={(selected) =>
                          type?.find((r) => r.value === selected)?.label ?? ''
                        }
                        error={errors?.type?.message as string}
                      />
                    )}
                  />

                  {selectedType !== 'individual' && (
                    <Input
                      placeholder="Organization Name"
                      label={
                        <span>
                          Organization Name{' '}
                          <span style={{ color: 'red' }}>*</span>
                        </span>
                      }
                      size="lg"
                      inputClassName="text-sm"
                      {...register('organizationName')}
                      error={errors.organizationName?.message}
                      className="[&>label>span]:font-medium"
                    />
                  )}

                  <Input
                    type="email"
                    placeholder="Email"
                    label={
                      <span>
                        Email Address <span style={{ color: 'red' }}>*</span>
                      </span>
                    }
                    size="lg"
                    inputClassName="text-sm"
                    {...register('email', {
                      required: 'Email is required',
                      pattern: {
                        value:
                          /^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,4}$/,
                        message: 'Invalid email format',
                      },
                      onChange: (e) => {
                        const trimmedEmail = e.target.value.trim();
                        e.target.value = trimmedEmail; // Update the input value
                        checkEmailAvailability(trimmedEmail);
                      },
                    })}
                    error={emailError}
                    className="[&>label>span]:font-medium"
                  />

                  {selectedType === 'individual' && (
                    <>
                      <Input
                        placeholder="First Name"
                        label={
                          <span>
                            First Name <span style={{ color: 'red' }}>*</span>
                          </span>
                        }
                        size="lg"
                        inputClassName="text-sm"
                        {...register('firstName', {
                          onChange: (e) =>
                            (e.target.value = e.target.value.trim()),
                        })}
                        error={errors.firstName?.message}
                        className="[&>label>span]:font-medium"
                      />
                      <Input
                        placeholder="Last Name"
                        label={
                          <span>
                            Last Name <span style={{ color: 'red' }}>*</span>
                          </span>
                        }
                        size="lg"
                        inputClassName="text-sm"
                        {...register('lastName', {
                          onChange: (e) =>
                            (e.target.value = e.target.value.trim()),
                        })}
                        error={errors.lastName?.message}
                        className="[&>label>span]:font-medium"
                      />
                    </>
                  )}



                  {selectedType === 'organization' && (
                    <>
                      <Input
                        placeholder="Contact person first name"
                        label={
                          <span>
                            Contact person first name <span style={{ color: 'red' }}>*</span>
                          </span>
                        }
                        size="lg"
                        inputClassName="text-sm"
                        {...register('contactPersonfirstName', {
                          onChange: (e) =>
                            (e.target.value = e.target.value.trim()),
                        })}
                        error={errors.contactPersonfirstName?.message}
                        className="[&>label>span]:font-medium"
                      />
                      <Input
                        placeholder="Contact person last name"
                        label={
                          <span>
                            Contact person last name <span style={{ color: 'red' }}>*</span>
                          </span>
                        }
                        size="lg"
                        inputClassName="text-sm"
                        {...register('contactPersonlastName', {
                          onChange: (e) =>
                            (e.target.value = e.target.value.trim()),
                        })}
                        error={errors.contactPersonlastName?.message}
                        className="[&>label>span]:font-medium"
                      />
                    </>
                  )}

                  {selectedType === 'organization' && (
                    <Input
                      placeholder="Phone Number"
                      label={
                        <span>
                          Phone Number <span style={{ color: 'red' }}>*</span>
                        </span>
                      }
                      size="lg"
                      inputClassName="text-sm"
                      {...register('phone')}
                      error={errors.phone?.message}
                      className="[&>label>span]:font-medium"
                    />
                  )}

                  {selectedType === 'individual' && (
                    <Input
                      placeholder="Phone Number"
                      label={
                        <span>
                          Phone Number <span style={{ color: 'red' }}>*</span>
                        </span>
                      }
                      size="lg"
                      inputClassName="text-sm"
                      {...register('phone')}
                      error={errors.phone?.message}
                      className="[&>label>span]:font-medium"
                    />
                  )}

                  {selectedType === 'individual' && (
                    <Controller
                      control={control}
                      name="gender"
                      render={({ field: { value, onChange } }) => (
                        <Select
                          dropdownClassName="!z-10"
                          inPortal={false}
                          placeholder="Select gender"
                          label="Gender"
                          size="lg"
                          selectClassName="font-medium text-sm"
                          optionClassName=""
                          options={gender}
                          onChange={(val: any) => {
                            onChange(val);
                            setSelectedGender(val);
                          }}
                          value={value}
                          className=""
                          getOptionValue={(option) => option.value}
                          displayValue={(selected) =>
                            gender?.find((r) => r.value === selected)?.label ??
                            ''
                          }
                          error={errors?.gender?.message as string}
                        />
                      )}
                    />
                  )}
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
                  <h4 className="text-base font-medium">Location</h4>
                  <p className="mt-2">Please provide your location.</p>
                </div>

                {/* Inputs */}
                <div className="space-y-5">
                  <Controller
                    control={control}
                    name="country"
                    render={({ field: { value, onChange } }) => (
                      <Select
                        dropdownClassName="!z-10"
                        inPortal={false}
                        placeholder="Country"
                        label={
                          <span>
                            Country <span style={{ color: 'red' }}>*</span>
                          </span>
                        }
                        size="lg"
                        selectClassName="font-medium text-sm"
                        optionClassName=""
                        options={country}
                        onChange={onChange}
                        value={value}
                        className="col-span-full"
                        getOptionValue={(option) => option.value}
                        displayValue={(selected) =>
                          country?.find((r) => r.value === selected)?.label ??
                          ''
                        }
                        error={errors?.country?.message as string}
                      />
                    )}
                  />

                  <Controller
                    control={control}
                    name="county"
                    render={({ field: { value, onChange } }) => (
                      <Select
                        dropdownClassName="!z-10"
                        inPortal={false}
                        placeholder="County/State"
                        label={
                          <span>
                            County/State <span style={{ color: 'red' }}>*</span>
                          </span>
                        }
                        size="lg"
                        selectClassName="font-medium text-sm"
                        options={county}
                        onChange={(selectedValue) => {
                          onChange(selectedValue);
                          // Update selectedCounty with the corresponding label
                          const selectedCountyLabel = county.find(
                            (county) => county.value === selectedValue
                          )?.label as keyof typeof counties;
                          setSelectedCounty(selectedCountyLabel);
                        }}
                        value={value}
                        className="col-span-full"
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
                        label={
                          <span>
                            Sub-County/Area{' '}
                            <span style={{ color: 'red' }}>*</span>
                          </span>
                        }
                        size="lg"
                        selectClassName="font-medium text-sm"
                        options={subCountyOptions}
                        onChange={onChange}
                        value={value}
                        className="col-span-full"
                        getOptionValue={(option) => option.value}
                        displayValue={(selected) =>
                          subCountyOptions?.find((r) => r.value === selected)
                            ?.label ?? ''
                        }
                        error={errors?.subCounty?.message as string}
                      />
                    )}
                  />

                  <Input
                    placeholder="Estate"
                    label={
                      <span>
                        Estate <span style={{ color: 'red' }}>*</span>
                      </span>
                    }
                    size="lg"
                    inputClassName="text-sm"
                    {...register('estate')}
                    error={errors.estate?.message}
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
                {/* Title and description */}
                <div className="col-span-full pb-10 @4xl:col-span-4">
                  <h4 className="text-base font-medium">Security</h4>
                  <p className="mt-2">Password and Verification</p>
                </div>

                {/* Inputs */}
                <div className="space-y-5">
                  <Password
                    label={
                      <span>
                        Password <span style={{ color: 'red' }}>*</span>
                      </span>
                    }
                    placeholder="Enter your password"
                    size="lg"
                    {...register('password')}
                    className="[&>label>span]:font-medium"
                    error={errors.password?.message}
                  />
                  <Password
                    label={
                      <span>
                        Confirm Password <span style={{ color: 'red' }}>*</span>
                      </span>
                    }
                    placeholder="Confirm password"
                    size="lg"
                    {...register('confirmPassword')}
                    className="[&>label>span]:font-medium"
                    error={errors.confirmPassword?.message}
                  />
                </div>
              </motion.div>
            )}

            {/* Step 4 */}
            {currentStep === 3 && (
              <motion.div
                initial={{ x: delta >= 0 ? '50%' : '-50%', opacity: 0 }}
                animate={{ x: 0, opacity: 1 }}
                transition={{ duration: 0.3, ease: 'easeInOut' }}
              >
                {/* Title and description */}
                <div className="col-span-full pb-5 @4xl:col-span-4">
                  <h4 className="text-base font-medium">
                    Verifications & Terms
                  </h4>
                  {/* <p className="mt-2">Verification</p> */}
                </div>

                {/* Inputs */}
                <div className="space-y-5">
                  <p className="mt-2 font-semibold text-gray-700">
                    {
                      <span>
                        Account Verification{' '}
                        <span style={{ color: 'red' }}>*</span>
                      </span>
                    }
                  </p>
                  <p className="">
                    Choose the channel you will use to verify your account
                  </p>
                  <Controller
                    control={control}
                    name="accountVerification"
                    render={({ field: { value, onChange } }) => (
                      <>
                        <RadioGroup
                          value={value}
                          setValue={onChange}
                          className="flex gap-4"
                        >
                          <Radio label="SMS" value="sms" />
                          <Radio label="Email" value="email" />
                        </RadioGroup>
                        {errors.accountVerification && (
                          <p className="mt-2 text-sm text-red-500">
                            {errors.accountVerification.message}
                          </p>
                        )}
                      </>
                    )}
                  />
                </div>

                <p className="mt-2 pt-10 font-semibold text-gray-700">
                  {
                    <span>
                      Terms & Policies <span style={{ color: 'red' }}>*</span>
                    </span>
                  }
                </p>
                <div className="col-span-2 flex flex-col items-start pt-3 text-gray-700">
                  <Checkbox
                    {...register('termsAndConditions')}
                    className="[&>label.items-center]:items-start [&>label>div.leading-none]:mt-0.5 [&>label>div.leading-none]:sm:mt-0 [&>label>span]:font-medium"
                    label={
                      <Text as="span" className="ps-1 text-gray-500">
                        I agree to the{' '}
                        <Link
                          href="https://jagedo.s3.us-east-1.amazonaws.com/legal/Jagedo%20Terms%20of%20Service.pdf"
                          className="font-semibold text-gray-700 transition-colors hover:text-primary"
                          target='_blank'
                          rel='noopener noreferrer'
                        >
                          Terms & Conditions
                        </Link>
                      </Text>
                    }
                  />
                  {errors.termsAndConditions && (
                    <p className="mt-2 text-sm text-red-500">
                      {errors.termsAndConditions.message}
                    </p>
                  )}
                </div>

                <div className="col-span-2 flex flex-col items-start pt-3 text-gray-700">
                  <Checkbox
                    {...register('privacyPolicy')}
                    className="[&>label.items-center]:items-start [&>label>div.leading-none]:mt-0.5 [&>label>div.leading-none]:sm:mt-0 [&>label>span]:font-medium"
                    label={
                      <Text as="span" className="ps-1 text-gray-500">
                        I agree to the{' '}
                        <Link
                          href="https://jagedo.s3.us-east-1.amazonaws.com/legal/Jagedo%20Data%20Protection%20Policy.pdf"
                          className="font-semibold text-gray-700 transition-colors hover:text-primary"
                          target='_blank'
                          rel='noopener noreferrer'
                        >
                          Data Privacy Policy
                        </Link>
                      </Text>
                    }
                  />

                  {errors.privacyPolicy && (
                    <p className="mt-2 text-sm text-red-500">
                      {errors.privacyPolicy.message}
                    </p>
                  )}
                </div>

                {/* <div className="col-span-2 flex flex-col items-start pt-3 text-gray-700">
                  <Checkbox
                    {...register('refundPolicy')}
                    className="[&>label.items-center]:items-start [&>label>div.leading-none]:mt-0.5 [&>label>div.leading-none]:sm:mt-0 [&>label>span]:font-medium"
                    label={
                      <Text as="span" className="ps-1 text-gray-500">
                        I agree to the{' '}
                        <Link
                          href="/"
                          className="font-semibold text-gray-700 transition-colors hover:text-primary"
                          target='_blank'
                          rel='noopener noreferrer'
                        >
                          Refund, Rework & Returns Policy
                        </Link>
                      </Text>
                    }
                  />
                  {errors.refundPolicy && (
                    <p className="mt-1 text-sm text-red-500">
                      {errors.refundPolicy.message}
                    </p>
                  )}
                </div> */}
              </motion.div>
            )}

            {/* {currentStep === 5 && (
                <>  
                  <h2 className='text-base font-semibold leading-7 text-gray-900'>
                    Complete
                  </h2>
                  <p className='mt-1 text-sm leading-6 text-gray-600'>
                    Thank you for your submission.
                  </p>
                </>
              )} */}
          </>
        )}
      </CustomMultiStepForm>
    </>
  );
}
