export type InitialStateType = {
  category: string;
};

export const initialState: InitialStateType = {
  category: '',
};

// Options
export const categoryOptions = [
  {
    label: 'Professional',
    value: 'professional',
  },
  {
    label: 'Contractor',
    value: 'contractor',
  },
];

export const statusOptions = [
  {
    label: 'Assigned Quotation',
    value: 'assigned quotation',
  },
];
