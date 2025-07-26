export type InitialStateType = {
  skill: string;
  county: string;
};

export const initialState: InitialStateType = {
  skill: '',
  county: '',
};

// Options
export const skillsOptions = [
  { label: 'New Construction', value: 'New Construction' },
  { label: 'Repairs', value: 'Repairs' },
  { label: 'Demolitions', value: 'Demolitions' },
  { label: 'Plumber', value: 'Plumber' },
  { label: 'Mason', value: 'Mason' },
  { label: 'Electrician', value: 'Electrician' },
  { label: 'Welder', value: 'Welder' },
  { label: 'Roofer', value: 'Roofer' },
  { label: 'Foreman', value: 'Foreman' },
  { label: 'Fitter', value: 'Fitter' },
  { label: 'Tile fixer', value: 'Tile fixer' },
  { label: 'Steel fixer', value: 'Steel fixer' },
  { label: 'Skimmers/Wall masters', value: 'Skimmers/Wall masters' },
  { label: 'Carpenter', value: 'Carpenter' },
  { label: 'Painter', value: 'Painter' },
  { label: 'Glass fitter', value: 'Glass fitter' },
];

export const statusOptions = [
  {
    label: 'Open',
    value: 'open',
  },
  {
    label: 'Closed',
    value: 'closed',
  },
  {
    label: 'Reviewed',
    value: 'reviewed',
  },
  {
    label: 'Unreviewed',
    value: 'unreviewed',
  },
];
