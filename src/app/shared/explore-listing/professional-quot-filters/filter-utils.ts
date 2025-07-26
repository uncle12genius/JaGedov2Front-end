export type InitialStateType = {
  category: string;
  status: string;
};

export const initialState: InitialStateType = {
  category: '',
  status: '',
};

// Options

export const statusOption = [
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
