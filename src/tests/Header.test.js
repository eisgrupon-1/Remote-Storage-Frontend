import React from 'react';
import { render, cleanup } from '@testing-library/react';
import { MemoryRouter } from 'react-router-dom';
import Header from '../Header';

afterEach(cleanup);

it('renders the navigation without crashing', () => {
  const { getByText } = render(<MemoryRouter><Header /></MemoryRouter>);
  expect(getByText('RemoteStorage')).toBeTruthy();
});
