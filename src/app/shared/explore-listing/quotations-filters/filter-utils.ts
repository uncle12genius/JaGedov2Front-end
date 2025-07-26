export type InitialStateType = {
  category: string;
  status: string;
};

export const initialState: InitialStateType = {
  category: '',
  status: '',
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

export const statusOption = [
  {
    label: 'Assigned',
    value: 'assigned',
  },
  {
    label: 'Assigned Quotation',
    value: 'assigned quotation',
  },
];
