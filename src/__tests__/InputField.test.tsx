import { describe, it, expect } from 'vitest';
import { render, screen, fireEvent } from '@testing-library/react';
import { InputField } from '@/components/InputField';

describe('InputField', () => {
  it('renders label and placeholder', () => {
    render(<InputField label="Name" placeholder="Type" />);
    expect(screen.getByLabelText('Name')).toBeInTheDocument();
    expect(screen.getByPlaceholderText('Type')).toBeInTheDocument();
  });

  it('shows error message when invalid', () => {
    render(<InputField label="Email" invalid errorMessage="Invalid" />);
    expect(screen.getByText('Invalid')).toBeInTheDocument();
    expect(screen.getByLabelText('Email')).toHaveAttribute('aria-invalid', 'true');
  });

  it('clears when clear button clicked', () => {
    let value = 'abc';
    const onChange = (e: React.ChangeEvent<HTMLInputElement>) => (value = e.target.value);
    render(<InputField label="Q" value={value} onChange={onChange} clearable />);
    fireEvent.click(screen.getByRole('button', { name: /clear input/i }));
    expect(value).toBe('');
  });
});