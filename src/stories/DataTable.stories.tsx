import type { Meta, StoryObj } from '@storybook/react';
import { DataTable, Column } from '@/components/DataTable';
import React from 'react';

type User = { id: number; name: string; email: string; role: 'Admin' | 'User' };

const data: User[] = [
  { id: 1, name: 'Asha', email: 'asha@example.com', role: 'Admin' },
  { id: 2, name: 'Rahul', email: 'rahul@example.com', role: 'User' },
  { id: 3, name: 'Fatima', email: 'fatima@example.com', role: 'User' },
  { id: 4, name: 'Zara', email: 'zara@example.com', role: 'Admin' }
];

const columns: Column<User>[] = [
  { key: 'name', title: 'Name', dataIndex: 'name', sortable: true },
  { key: 'email', title: 'Email', dataIndex: 'email', sortable: true },
  { key: 'role', title: 'Role', dataIndex: 'role', sortable: true }
];

const meta: Meta<typeof DataTable<User>> = {
  title: 'Components/DataTable',
  component: DataTable,
  parameters: { layout: 'centered' }
};
export default meta;

export const Basic: StoryObj<typeof DataTable<User>> = {
  render: () => <DataTable<User> data={data} columns={columns} />
};

export const Loading: StoryObj<typeof DataTable<User>> = {
  render: () => <DataTable<User> data={[]} columns={columns} loading />
};

export const Empty: StoryObj<typeof DataTable<User>> = {
  render: () => <DataTable<User> data={[]} columns={columns} />
};

export const SelectableMultiple: StoryObj<typeof DataTable<User>> = {
  render: () => (
    <DataTable<User>
      data={data}
      columns={columns}
      selectable
      selectionMode="multiple"
      onRowSelect={(rows) => console.log(rows)}
    />
  )
};

export const SelectableSingle: StoryObj<typeof DataTable<User>> = {
  render: () => (
    <DataTable<User>
      data={data}
      columns={columns}
      selectable
      selectionMode="single"
      onRowSelect={(rows) => console.log(rows)}
    />
  )
};