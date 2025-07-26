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
    label: 'Fundi',
    value: 'fundi',
  },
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
    label: 'Paid',
    value: 'paid',
  },
  {
    label: 'Assigned',
    value: 'assigned',
  },
  {
    label: 'Under Review',
    value: 'under review',
  },
];
