import { z } from 'zod';
import { messages } from '@/config/messages';
import {
  validateEmail,
  validatePassword,
  validateConfirmPassword,
} from '@/utils/validators/common-rules';

// form zod validation schema

export const baseUserFormSchema = z.object({
  firstName: z.string().min(1, { message: messages.firstNameRequired }),
  lastName: z.string().min(1, { message: messages.lastNameRequired }),
  email: validateEmail,
  phone: z.string().regex(/^(07|01)\d{8}$/, {
    message: 'Please enter a valid phone number',
  }),
  county: z.string().min(1, { message: messages.countyIsRequired }),
  subCounty: z.string().min(1, { message: messages.subCountyIsRequired }),
  estate: z.string().min(1, { message: messages.estateIsRequired }),
});

export const signUpSchema = baseUserFormSchema
  .extend({
    password: validatePassword, // Assuming validatePassword is a Zod schema
    confirmPassword: z.string(), // Validation will be handled by refine
    idNo: z
      .string()
      .length(8, { message: 'ID Number must be at least 8 characters long' })
      .regex(/^\d+$/, { message: 'ID Number must contain numbers only' }),
    gender: z.string().min(1, { message: messages.genderIsRequired }),
    country: z.string().min(1, { message: messages.countryIsRequired }),
    accountVerification: z
      .string()
      .min(1, { message: messages.accountVerificationIsRequired }),
    termsAndConditions: z.boolean().refine((value) => value === true, {
      message: 'You must accept the terms and conditions',
    }),
    privacyPolicy: z.boolean().refine((value) => value === true, {
      message: 'You must accept the privacy policy',
    }),
  })
  .refine((data) => data.password === data.confirmPassword, {
    message: 'Passwords do not match',
    path: ['confirmPassword'], // Error will appear under the confirmPassword field
  });

const baseSignUpSchema = signUpSchema._def.schema;

export const fundiSignUpFormSchema = z
  .object({
    category: z.string().optional(),
    firstName: z.string().min(1, { message: messages.firstNameRequired }),
    lastName: z.string().min(1, { message: messages.lastNameRequired }),
    email: validateEmail,
    phone: z.string().regex(/^(07|01)\d{8}$/, {
      message: 'Please enter a valid phone number',
    }),

    county: z.string().min(1, { message: messages.countyIsRequired }),
    subCounty: z.string().min(1, { message: messages.subCountyIsRequired }),
    estate: z.string().min(1, { message: messages.estateIsRequired }),
    password: validatePassword, // Assuming validatePassword is a Zod schema
    confirmPassword: z.string(), // Validation will be handled by refine
    idNo: z
      .string()
      .length(8, { message: 'ID Number must be at least 8 characters long' })
      .regex(/^\d+$/, { message: 'ID Number must contain numbers only' }),

    gender: z.string().min(1, { message: messages.genderIsRequired }),
    country: z.string().min(1, { message: messages.countryIsRequired }),
    skill: z.string().min(1, { message: messages.skillIsRequired }),

    accountVerification: z
      .string()
      .min(1, { message: messages.accountVerificationIsRequired }),
    termsAndConditions: z.boolean().refine((value) => value === true, {
      message: 'You must accept the terms and conditions',
    }),
    privacyPolicy: z.boolean().refine((value) => value === true, {
      message: 'You must accept the privacy policy',
    }),
  })
  .refine((data) => data.password === data.confirmPassword, {
    message: 'Passwords do not match',
    path: ['confirmPassword'], // Error will appear under the confirmPassword field
  });

export const professionalSignUpFormSchema = z
  .object({
    category: z.string().optional(),
    firstName: z.string().min(1, { message: messages.firstNameRequired }),
    lastName: z.string().min(1, { message: messages.lastNameRequired }),
    email: validateEmail,
    phone: z.string().regex(/^(07|01)\d{8}$/, {
      message: 'Please enter a valid phone number',
    }),
    county: z.string().min(1, { message: messages.countyIsRequired }),
    subCounty: z.string().min(1, { message: messages.subCountyIsRequired }),
    estate: z.string().min(1, { message: messages.estateIsRequired }),
    password: validatePassword, // Assuming validatePassword is a Zod schema
    confirmPassword: z.string(), // Validation will be handled by refine
    idNo: z
      .string()
      .length(8, { message: 'ID Number must be at least 8 characters long' })
      .regex(/^\d+$/, { message: 'ID Number must contain numbers only' }),
    gender: z.string().min(1, { message: messages.genderIsRequired }),
    country: z.string().min(1, { message: messages.countryIsRequired }),
    profession: z.string().optional(),

    accountVerification: z
      .string()
      .min(1, { message: messages.accountVerificationIsRequired }),
    termsAndConditions: z.boolean().refine((value) => value === true, {
      message: 'You must accept the terms and conditions',
    }),
    privacyPolicy: z.boolean().refine((value) => value === true, {
      message: 'You must accept the privacy policy',
    }),
  })
  .refine((data) => data.password === data.confirmPassword, {
    message: 'Passwords do not match',
    path: ['confirmPassword'], // Error will appear under the confirmPassword field
  });

export const contractorSignUpFormSchema = z
  .object({
    firstName: z.string().min(1, { message: messages.firstNameRequired }),
    lastName: z.string().min(1, { message: messages.lastNameRequired }),

    organizationName: z.string().min(1, { message: messages.fieldIsRequired }),
    email: validateEmail, // Assuming validateEmail is a Zod schema
    phone: z.string().regex(/^(07|01)\d{8}$/, {
      message: 'Please enter a valid phone number',
    }),
    country: z.string().min(1, { message: messages.countryIsRequired }),
    county: z.string().min(1, { message: messages.countyIsRequired }),
    subCounty: z.string().min(1, { message: messages.subCountyIsRequired }),
    estate: z.string().min(1, { message: messages.estateIsRequired }),
    password: validatePassword,
    confirmPassword: z.string(),

    accountVerification: z
      .string()
      .min(1, { message: messages.accountVerificationIsRequired }),
    // accountVerification: z.string().optional(),
    termsAndConditions: z.boolean().refine((value) => value === true, {
      message: 'You must accept the terms and conditions',
    }),
    privacyPolicy: z.boolean().refine((value) => value === true, {
      message: 'You must accept the privacy policy',
    }),
  })
  .refine((data) => data.password === data.confirmPassword, {
    message: 'Passwords do not match',
    path: ['confirmPassword'], // Error will appear under the confirmPassword field
  });

export const hardwareSignUpFormSchema = z
  .object({
    hardwareName: z.string().min(1, { message: messages.fieldIsRequired }),
    email: validateEmail, // Assuming validateEmail is a Zod schema
    // category: z.string().min(1, { message: messages.categoryIsRequired }),
    phone: z.string().regex(/^(07|01)\d{8}$/, {
      message: 'Please enter a valid phone number',
    }),
    firstName: z.string().min(1, { message: messages.firstNameRequired }),
    lastName: z.string().min(1, { message: messages.lastNameRequired }),
    country: z.string().min(1, { message: messages.countryIsRequired }),
    county: z.string().min(1, { message: messages.countyIsRequired }),
    subCounty: z.string().min(1, { message: messages.subCountyIsRequired }),
    estate: z.string().min(1, { message: messages.estateIsRequired }),
    password: validatePassword,
    confirmPassword: z.string(),

    accountVerification: z
      .string()
      .min(1, { message: messages.accountVerificationIsRequired }),
    // accountVerification: z.string().optional(),
    termsAndConditions: z.boolean().refine((value) => value === true, {
      message: 'You must accept the terms and conditions',
    }),
    privacyPolicy: z.boolean().refine((value) => value === true, {
      message: 'You must accept the privacy policy',
    }),
  })
  .refine((data) => data.password === data.confirmPassword, {
    message: 'Passwords do not match',
    path: ['confirmPassword'], // Error will appear under the confirmPassword field
  });

export const spSignUpFormSchema = baseSignUpSchema.extend({
  skill: z.string().optional(),
  profession: z.string().optional(),
  category: z.string().optional(),
});

export const refinedSpSignUpFormSchema = spSignUpFormSchema.refine(
  (data) => {
    return data.skill || data.profession || data.category;
  },
  {
    message: 'Field is required',
  }
);

export const customerSignUpFormSchema = z
  .object({
    type: z.enum(['individual', 'organization'], {
      errorMap: () => ({ message: 'Type is required' }),
    }),
    firstName: z.string().optional(),
    lastName: z.string().optional(),

    email: validateEmail, // Assuming validateEmail is a Zod schema
    password: validatePassword, // Assuming validatePassword is a Zod schema
    confirmPassword: z.string(), // No need for custom validation here, refine will handle it

    organizationName: z.string().optional(), // Optional, required if type is organization
    gender: z.string().optional(), // Optional, required if type is individual
    phone: z.string().regex(/^(07|01)\d{8}$/, {
      message: 'Please enter a valid phone number',
    }),
    // Contact person Details
    contactPersonfirstName: z.string().min(1, { message: messages.contactPersonFirstName }).optional(),
    contactPersonlastName: z.string().min(1, { message: messages.contactPersonLastName }).optional(),
    
    country: z.string().min(1, { message: messages.countryIsRequired }),
    county: z.string().min(1, { message: messages.countyIsRequired }),
    subCounty: z.string().min(1, { message: messages.subCountyIsRequired }),
    estate: z.string().min(1, { message: messages.estateIsRequired }),
    accountVerification: z
      .string()
      .min(1, { message: messages.accountVerificationIsRequired }),
    termsAndConditions: z.boolean().refine((value) => value === true, {
      message: 'You must accept the terms and conditions',
    }),
    privacyPolicy: z.boolean().refine((value) => value === true, {
      message: 'You must accept the privacy policy',
    }),
  })
  .refine(
    (data) => {
      if (data.type === 'individual') {
        // First name, last name, and gender are required for individuals
        return data.firstName && data.lastName && data.gender;
      }
      if (data.type === 'organization') {
        // Organization name is required for organizations
        return data.organizationName && data.contactPersonfirstName && data.contactPersonlastName;
      }
      return true;
    },
    {
      message:
        'First name, last name, and gender are required for individuals; organization name is required for organizations',
      path: ['type'],
    }
  )
  .refine((data) => data.password === data.confirmPassword, {
    message: 'Passwords do not match',
    path: ['confirmPassword'], // Error will appear under the confirmPassword field
  });

// generate form types from zod validation schema
export type FundiSignUpFormSchema = z.infer<typeof fundiSignUpFormSchema>;
export type ContractorSignUpFormSchema = z.infer<
  typeof contractorSignUpFormSchema
>;
export type HardwareSignUpFormSchema = z.infer<typeof hardwareSignUpFormSchema>;
export type ProfessionalSignUpFormSchema = z.infer<
  typeof professionalSignUpFormSchema
>;
export type RefinedSpSignUpFormSchema = z.infer<
  typeof refinedSpSignUpFormSchema
>;

export type CustomerSignUpFormSchema = z.infer<typeof customerSignUpFormSchema>;
