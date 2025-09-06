import type { Meta, StoryObj } from '@storybook/react';
import { InputField } from '@/components/InputField';
import React from 'react';

const meta: Meta<typeof InputField> = {
  title: 'Components/InputField',
  component: InputField,
  parameters: { layout: 'centered' }
};
export default meta;

export const Variants: StoryObj<typeof InputField> = {
  render: () => (
    <div className="w-96 space-y-4">
      <InputField label="Outlined" placeholder="Search" variant="outlined" />
      <InputField label="Filled" placeholder="Your name" variant="filled" />
      <InputField label="Ghost" placeholder="Email" variant="ghost" />
    </div>
  )
};

export const States: StoryObj<typeof InputField> = {
  render: () => (
    <div className="w-96 space-y-4">
      <InputField label="Default" placeholder="Type here" />
      <InputField label="Invalid" invalid errorMessage="Required" />
      <InputField label="Disabled" disabled placeholder="Can't type" />
      <InputField label="Loading" loading helperText="Fetching…" />
    </div>
  )
};

export const Extras: StoryObj<typeof InputField> = {
  render: () => {
    const [val, setVal] = React.useState('Hello');
    return (
      <div className="w-96 space-y-4">
        <InputField label="Clearable" value={val} onChange={(e) => setVal(e.target.value)} clearable />
        <InputField label="Password" type="password" passwordToggle />
        <div className="dark p-4 rounded-xl bg-gray-900">
          <InputField label="Dark Mode" variant="filled" helperText="Looks great in dark" />
        </div>
      </div>
    );
  }
};
