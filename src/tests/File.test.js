import React from 'react';
import { render, cleanup } from '@testing-library/react';
import FileList from '../file-list/FileList';

const match = { params: { name: null } };
const originalFetch = global.fetch;

beforeEach(() => {
  // Keep these rendering tests independent of the storage backend.
  global.fetch = jest.fn(() => new Promise(() => {}));
});

afterEach(() => {
  cleanup();
  global.fetch = originalFetch;
});

it('renders without crashing', () => {
  render(<FileList match={match} />);
  expect(global.fetch).toHaveBeenCalledTimes(1);
});

it('renders Lista de archivos title', () => {
  const { getByText } = render(<FileList match={match} />);
  expect(getByText('Lista de archivos').className).toBe('Title');
});

it('renders file table with these columns', () => {
  const { getByText } = render(<FileList match={match} />);
  for (const label of ['Nombre', 'Peso (bytes)', 'Accion']) {
    expect(getByText(label).tagName).toBe('TH');
  }
});
