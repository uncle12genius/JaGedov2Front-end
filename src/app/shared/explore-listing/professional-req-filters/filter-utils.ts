export type InitialStateType = {
  category: string;
  status: string;
};

export const initialState: InitialStateType = {
  category: '',
  status: '',
};

// Options
export const categoryOptions = [];

export const statusOptions = [
  {
    label: 'Assigned',
    value: 'assigned',
  },
  {
    label: 'Assigned Quotation',
    value: 'assigned quotation',
  },
];
