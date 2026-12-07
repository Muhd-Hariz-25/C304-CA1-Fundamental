import { fireEvent, render, screen } from '@testing-library/react';

jest.mock('./components/Dashboard', () => () => null);

import App from './App';

test('manager can edit an invoice and no longer sees a delete action', () => {
  render(<App />);

  fireEvent.click(screen.getByRole('button', { name: /Sarah Tan/ }));
  fireEvent.click(screen.getByRole('button', { name: /Records/ }));

  expect(screen.queryByRole('button', { name: 'Delete' })).not.toBeInTheDocument();
  fireEvent.click(screen.getAllByRole('button', { name: 'Edit' })[0]);

  expect(screen.getByRole('heading', { name: 'Edit Invoice' })).toBeInTheDocument();
  expect(screen.getByDisplayValue('Corporate Lunch Catering')).toBeInTheDocument();
  expect(screen.getByDisplayValue('850.5')).toBeInTheDocument();

  fireEvent.change(screen.getByDisplayValue('Corporate Lunch Catering'), {
    target: { value: 'Updated Catering' },
  });
  fireEvent.click(screen.getByRole('button', { name: 'Update Invoice' }));

  expect(screen.getByText('Updated Catering')).toBeInTheDocument();
});
