import type { Meta, StoryObj } from '@storybook/react';
import DataTable, { DataTableProps } from './DataTable';

interface User {
  id: number;
  name: string;
  age: number;
}

const data: User[] = [
  { id: 1, name: 'Alice', age: 25 },
  { id: 2, name: 'Bob', age: 30 },
  { id: 3, name: 'Charlie', age: 28 },
];

const columns = [
  { key: 'name', title: 'Name', dataIndex: 'name', sortable: true },
  { key: 'age', title: 'Age', dataIndex: 'age', sortable: true }
];

const meta: Meta<DataTableProps<User>> = {
  title: 'Components/DataTable',
  component: DataTable,
  args: {
    data,
    columns,
    selectable: true
  }
};

export default meta;
type Story = StoryObj<DataTableProps<User>>;

export const Default: Story = {};

export const Loading: Story = {
  args: {
    loading: true
  }
};

export const Empty: Story = {
  args: {
    data: []
  }
};
