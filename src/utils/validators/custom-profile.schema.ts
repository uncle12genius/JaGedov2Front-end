import { baseUserFormSchema } from './custom-signup-schema';
import { messages } from '@/config/messages';
import { z } from 'zod';
import { contractorSignUpFormSchema } from './custom-signup.schema';
import { county } from '@/app/shared/organization/data';

export const fundiProfileSchema = baseUserFormSchema.extend({
  skill: z.string().min(1, { message: messages.skillIsRequired }),
  level: z.string().optional(),
  years: z.string().min(1, { message: messages.yearsIsRequired }),
  // skill: z.string().optional(),
  // level: z.string().optional(),
  // years: z.string().optional(),
  idPic: z.any().refine((value) => value !== undefined, {
    message: messages.idPicIsRequired,
  }),
  certificates: z.any().refine((value) => value !== undefined, {
    message: messages.certificatesIsRequired,
  }),
  ncaCard: z.any().refine((value) => value !== undefined, {
    message: messages.ncaCardIsRequired,
  }),
  gender: z.string().min(1, { message: messages.genderIsRequired }),
  resume: z.any().optional(),
  question1: z.string().min(1, { message: messages.fieldIsRequired }),
  question2: z.string().min(1, { message: messages.fieldIsRequired }),
  question3: z.string().min(1, { message: messages.fieldIsRequired }),
  question4: z.string().min(1, { message: messages.fieldIsRequired }),
});

export const adminFundiProfileSchema = baseUserFormSchema.extend({
  skill: z.string().min(1, { message: messages.skillIsRequired }),
  level: z.string().min(1, { message: 'Level is required' }),
  years: z.string().min(1, { message: messages.yearsIsRequired }),
  // skill: z.string().optional(),
  // level: z.string().optional(),
  // years: z.string().optional(),
  idPic: z.any().refine((value) => value !== undefined, {
    message: messages.idPicIsRequired,
  }),
  certificates: z.any().refine((value) => value !== undefined, {
    message: messages.certificatesIsRequired,
  }),
  ncaCard: z.any().refine((value) => value !== undefined, {
    message: messages.ncaCardIsRequired,
  }),
  gender: z.string().min(1, { message: messages.genderIsRequired }),
  resume: z.any().optional(),
  question1: z.string().min(1, { message: messages.fieldIsRequired }),
  question2: z.string().min(1, { message: messages.fieldIsRequired }),
  question3: z.string().min(1, { message: messages.fieldIsRequired }),
  question4: z.string().min(1, { message: messages.fieldIsRequired }),
});

export const adminProfileSchema = baseUserFormSchema.extend({
  // skill: z.string().optional(),
  // level: z.string().optional(),
  // years: z.string().optional(),
  idPic: z.any().refine((value) => value !== undefined, {
    message: messages.idPicIsRequired,
  }),
});

export const organizationProfileSchema = baseUserFormSchema.extend({
  orgName: z.string().min(1, { message: messages.fieldIsRequired }),
  regNo: z.string().min(1, { message: messages.fieldIsRequired }),
  type: z.string().min(1, { message: messages.fieldIsRequired }),
  pin: z.string().min(10, { message: messages.fieldIsRequired }),

  // Contact person Details
  contactPersonfirstName: z.string().min(1, { message: messages.contactPersonFirstName }),
  contactPersonlastName: z.string().min(1, { message: messages.contactPersonLastName }),

  // skill: z.string().optional(),
  // level: z.string().optional(),
  // years: z.string().optional(),
});

const baseSignUpSchema = contractorSignUpFormSchema._def.schema;

const baseSchema = baseSignUpSchema.omit({
  password: true,
  confirmPassword: true,
  termsAndConditions: true,
  privacyPolicy: true,
  returnsPolicy: true,
});

export const contractorProfileSchema = baseSchema.extend({
  firstName: z.string().min(1, { message: messages.firstNameRequired }),
  lastName: z.string().min(1, { message: messages.lastNameRequired }),
  companyName: z.string().min(1, { message: messages.companyNameIsRequired }),
  // idNo: z.string().min(1, { message: messages.nationalIdIsRequired }),
  companyNumber: z
    .string()
    .min(1, { message: messages.companyNumberIsRequired }),
  // registrationNumber: z
  //   .string()
  //   .min(1, { message: messages.registrationNumberIsRequired }),
  categoriesTable: z.array(
    z.object({
      category: z.string().min(1, { message: messages.categoryIsRequired }),
      subCategory: z.string().min(1, { message: messages.classIsRequired }),
      ncaCard: z.any().refine((value) => value !== undefined, {
        message: messages.ncaCardIsRequired,
      }),
    })
  ),

  portfolio: z.any().optional(),
  pinCertificate: z.any().optional(),
  companyProfile: z.any().optional(),
  businessRegistration: z.any().optional(),
});

export const hardwareProfileSchema = baseSchema.extend({
  category: z.string().min(1, { message: messages.categoryIsRequired }),
  hardwareName: z.string().min(1, { message: messages.hardwareNameIsRequired }),
  businessName: z.string().min(1, { message: messages.businessNameIsRequired }),
  county: z.string().min(1, { message: messages.countyIsRequired }),
  subCounty: z.string().min(1, { message: messages.subCountyIsRequired }),
  email: z.string().email({ message: messages.emailIsRequired }),
  estate: z.string().min(1, { message: messages.estateIsRequired }),
  firstName: z.string().min(1, { message: messages.firstNameRequired }),
  lastName: z.string().min(1, { message: messages.lastNameRequired }),
  phone: z.string().min(1, { message: messages.phoneNumberIsRequired }),
  contactEmail: z.string().email({ message: messages.emailIsRequired }),
  certificateOfIncorporation: z.any().optional(),
  kraPIN: z.any().optional(),
  businessPermit: z.any().optional(),
});

export const professionalProfileSchema = baseUserFormSchema.extend({
  profession: z.string().min(1, { message: 'Profession is required' }),
  // field: z.string().min(1, { message: 'Field is required' }),
  field: z.string().optional(),
  level: z.string().optional(),
  years: z.string().min(1, { message: messages.yearsIsRequired }),
  // idPic: z.any().refine((value) => value !== undefined, {
  //   message: messages.idPicIsRequired,
  // }),
  idPic: z.any().optional(),
  kcse: z.any().optional(),
  degree: z.any().optional(),
  registrationCertificate: z.any().optional(),
  resume: z.any().optional(),
  portfolio: z.any().optional(),
  pinCertificate: z.any().optional(),
  taxCompliance: z.any().optional(),
  previousWorkAttachments: z.any().optional(),
});

export const adminProfessionalProfileSchema = baseUserFormSchema.extend({
  profession: z.string().min(1, { message: 'Profession is required' }),
  // field: z.string().min(1, { message: 'Field is required' }),
  field: z.string().optional(),
  level: z.string().min(1, { message: 'Level is required' }),
  years: z.string().min(1, { message: messages.yearsIsRequired }),
  // idPic: z.any().refine((value) => value !== undefined, {
  //   message: messages.idPicIsRequired,
  // }),
  idPic: z.any().optional(),
  kcse: z.any().optional(),
  degree: z.any().optional(),
  registrationCertificate: z.any().optional(),
  resume: z.any().optional(),
  portfolio: z.any().optional(),
  pinCertificate: z.any().optional(),
  taxCompliance: z.any().optional(),
  previousWorkAttachments: z.any().optional(),
});

// generate form types from zod validation schema
export type FundiProfileSchema = z.infer<typeof fundiProfileSchema>;
export type AdminFundiProfileSchema = z.infer<typeof adminFundiProfileSchema>;

export type OrganizationProfileSchema = z.infer<
  typeof organizationProfileSchema
>;
export type ContractorProfileSchema = z.infer<typeof contractorProfileSchema>;
export type HardwareProfileSchema = z.infer<typeof hardwareProfileSchema>;
export type ProfessionalProfileSchema = z.infer<
  typeof professionalProfileSchema
>;

export type AdminProfessionalProfileSchema = z.infer<
  typeof adminProfessionalProfileSchema
>;

export type AdminProfileSchema = z.infer<typeof adminProfileSchema>;
