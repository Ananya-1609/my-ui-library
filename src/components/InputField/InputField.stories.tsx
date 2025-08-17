import type { Meta, StoryObj } from '@storybook/react';
import InputField, { InputFieldProps } from './InputField';

const meta: Meta<InputFieldProps> = {
  title: 'Components/InputField',
  component: InputField,
  args: {
    label: 'Username',
    placeholder: 'Enter username',
    helperText: 'This is a helper text',
    variant: 'outlined',
    size: 'md',
  }
};

export default meta;
type Story = StoryObj<InputFieldProps>;

export const Default: Story = {};
export const Invalid: Story = {
  args: {
    invalid: true,
    errorMessage: 'Required field',
  }
};
export const Disabled: Story = {
  args: {
    disabled: true
  }
};
