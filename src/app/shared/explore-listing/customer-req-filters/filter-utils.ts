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
    value: 'Fundi',
  },
  {
    label: 'Professional',
    value: 'Professional',
  },
  {
    label: 'Contractor',
    value: 'Contractor',
  },
];

export const statusOptions = [
  {
    label: 'Paid',
    value: 'paid',
  },
  {
    label: 'Draft',
    value: 'draft',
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
