import { ProfessionalProfileSchema } from '@/utils/validators/custom-profile.schema';

// here's where you specify the steps
// note: if the fields don't match the inputs that you have in the steps file,
// the output variable inside custom-multi-step-form/index.tsx will be false,
// and it won't take you to the next step

export const professionalProfileSteps = [
  {
    id: 'Step 1',
    name: 'Personal Details',
    fields: [
      'firstName',
      'lastName',
      'email',
      'phoneNo',
      'county',
      'subCounty',
      'estate',
    ],
  },
  {
    id: 'Step 2',
    name: 'Required Details',
    fields: [
      'profession',
      'field',
      'level',
      'years',
      'idPic',
      'kcse',
      'degree',
      'registrationCertificate',
      'resume',
      'portfolio',
      'pinCertificate',
      'taxCompliance',
    ],
  },
];

// if there's any 'Select' inputs, specify the values here
export const category = [
  {
    label: 'Water',
    value: 'water',
  },
  {
    label: 'Electricity',
    value: 'electricity',
  },
];

export const subCategory = [
  {
    label: '8',
    value: '8',
  },
  {
    label: '5',
    value: '5',
  },
  {
    label: '2',
    value: '2',
  },
];

export const field = [
  {
    label: 'Foreman',
    value: 'foreman',
  },
  {
    label: 'Welder',
    value: 'welder',
  },
  {
    label: 'Builder',
    value: 'builder',
  },
];

export const level = [
  {
    label: 'Student',
    value: 'student',
  },
  {
    label: 'Technician',
    value: 'technician',
  },
  {
    label: 'Graduate',
    value: 'graduate',
  },
  {
    label: 'Professional',
    value: 'professional',
  },
  {
    label: 'Senior',
    value: 'senior',
  },
];

export const years = [
  {
    label: '0',
    value: '0',
  },
  {
    label: '1',
    value: '1',
  },
  {
    label: '2',
    value: '2',
  },
  {
    label: '3',
    value: '3',
  },
  {
    label: '4',
    value: '4',
  },
  {
    label: '5+',
    value: '5+',
  },
];
