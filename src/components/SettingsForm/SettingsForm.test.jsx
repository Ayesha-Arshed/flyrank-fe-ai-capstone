import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { describe, it, expect, vi } from 'vitest';
import SettingsForm from './SettingsForm';

describe('SettingsForm Component', () => {
  it('renders all form fields, labels, and the submit button', () => {
    render(<SettingsForm />);

    expect(screen.getByLabelText(/full name/i)).toBeInTheDocument();
    expect(screen.getByLabelText(/email/i)).toBeInTheDocument();
    expect(screen.getByLabelText(/notification preference/i)).toBeInTheDocument();
    expect(screen.getByRole('button', { name: /submit/i })).toBeInTheDocument();
  });

  it('(1) displays validation errors correctly on blur when invalid and clears on valid input', async () => {
    const user = userEvent.setup();
    render(<SettingsForm />);

    const nameInput = screen.getByLabelText(/full name/i);
    const emailInput = screen.getByLabelText(/email/i);

    // Initial state: no errors shown
    expect(screen.queryByText(/name must be at least 2 characters/i)).not.toBeInTheDocument();
    expect(screen.queryByText(/please enter a valid email address/i)).not.toBeInTheDocument();

    // Type invalid name 'J' and blur
    await user.type(nameInput, 'J');
    await user.tab();

    const nameError = screen.getByText(/name must be at least 2 characters/i);
    expect(nameError).toBeInTheDocument();
    expect(nameInput).toHaveAttribute('aria-invalid', 'true');
    expect(nameInput).toHaveAttribute('aria-describedby', 'fullName-error');

    // Type invalid email 'notanemail' and blur
    await user.type(emailInput, 'notanemail');
    await user.tab();

    const emailError = screen.getByText(/please enter a valid email address/i);
    expect(emailError).toBeInTheDocument();
    expect(emailInput).toHaveAttribute('aria-invalid', 'true');
    expect(emailInput).toHaveAttribute('aria-describedby', 'email-error');

    // Fix name input to valid 'Jane'
    await user.clear(nameInput);
    await user.type(nameInput, 'Jane');

    // Name error should clear
    expect(screen.queryByText(/name must be at least 2 characters/i)).not.toBeInTheDocument();
    expect(nameInput).toHaveAttribute('aria-invalid', 'false');

    // Fix email input to valid 'jane@example.com'
    await user.clear(emailInput);
    await user.type(emailInput, 'jane@example.com');

    // Email error should clear
    expect(screen.queryByText(/please enter a valid email address/i)).not.toBeInTheDocument();
    expect(emailInput).toHaveAttribute('aria-invalid', 'false');
  });

  it('(2) submit button is disabled when form is invalid and enabled when valid', async () => {
    const user = userEvent.setup();
    render(<SettingsForm />);

    const submitBtn = screen.getByRole('button', { name: /submit/i });
    const nameInput = screen.getByLabelText(/full name/i);
    const emailInput = screen.getByLabelText(/email/i);

    // Initially disabled
    expect(submitBtn).toBeDisabled();

    // Fill valid name only -> still disabled
    await user.type(nameInput, 'Alex Morgan');
    expect(submitBtn).toBeDisabled();

    // Fill invalid email -> still disabled
    await user.type(emailInput, 'invalid-email');
    expect(submitBtn).toBeDisabled();

    // Fix email -> enabled
    await user.clear(emailInput);
    await user.type(emailInput, 'alex@example.com');
    expect(submitBtn).toBeEnabled();
  });

  it('(3) valid submission calls onSubmit handler with form data', async () => {
    const user = userEvent.setup();
    const handleSubmit = vi.fn();

    render(<SettingsForm onSubmit={handleSubmit} />);

    const nameInput = screen.getByLabelText(/full name/i);
    const emailInput = screen.getByLabelText(/email/i);
    const prefSelect = screen.getByLabelText(/notification preference/i);
    const submitBtn = screen.getByRole('button', { name: /submit/i });

    await user.type(nameInput, 'Sophia Taylor');
    await user.type(emailInput, 'sophia@example.com');
    await user.selectOptions(prefSelect, 'SMS');

    expect(submitBtn).toBeEnabled();
    await user.click(submitBtn);

    expect(handleSubmit).toHaveBeenCalledTimes(1);
    expect(handleSubmit).toHaveBeenCalledWith({
      fullName: 'Sophia Taylor',
      email: 'sophia@example.com',
      notificationPreference: 'SMS',
    });
  });
});
