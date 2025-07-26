import { FundiProfileSchema } from '@/utils/validators/custom-profile.schema';

// here's where you specify the steps
// note: if the fields don't match the inputs that you have in the steps file,
// the output variable inside custom-multi-step-form/index.tsx will be false,
// and it won't take you to the next step

export const fundiProfileSteps = [
  {
    id: 'Step 1',
    name: 'Personal Details',
    fields: [
      'firstName',
      'lastName',
      'phoneNo',
      'email',
      'gender',
      'county',
      'subCounty',
      'estate',
    ],
  },
  {
    id: 'Step 2',
    name: 'Required Details',
    fields: [
      'skill',
      'level',
      'years',
      'idPic',
      'certificates',
      'resume',
      'ncaCard',
    ],
  },
  {
    id: 'Step 3',
    name: 'Evaluation Form',
    fields: ['question'],
  },
];

export const ATTACHMENTS_TABLE_DEFAULT_VALUE = [
  {
    docName: '',
    attachment: '',
  },
];

// set initial values for the form fields here
export const fundiInitialValues: FundiProfileSchema = {
  firstName: 'Olive',
  lastName: 'Wangari',
  email: 'olivewangari@gmail.com',
  skill: 'mason',
  phoneNo: '0704093284',
  gender: 'female',
  county: 'kisumu',
  subCounty: 'kisumu central',
  estate: 'Tom Mboya',
  level: 'masterfundi',
  years: '8',
  idPic: '',
  certificates: '',
  ncaCard: '',
  question1: '',
  question2: '',
  question3: '',
  question4: '',
  idNo: '',
};

// if there's any 'Select' inputs, specify the values here

export const gender = [
  {
    label: 'Male',
    value: 'male',
  },
  {
    label: 'Female',
    value: 'female',
  },

  {
    label: 'Rather Not Say',
    value: 'rather not say',
  },
];

export const level = [
  {
    label: 'Master Fundi',
    value: 'masterfundi',
  },
  {
    label: 'Skilled',
    value: 'skilled',
  },
  {
    label: 'Semi skilled',
    value: 'semiSkilled',
  },
  {
    label: 'Unskilled',
    value: 'unskilled',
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

export const booleanQuestion = [
  {
    label: 'Yes',
    value: 'yes',
  },
  {
    label: 'No',
    value: 'no',
  },
];
