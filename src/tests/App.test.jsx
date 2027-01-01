import React from 'react';
import { render, cleanup, fireEvent } from '@testing-library/react';
import App from '../App';

afterEach(() => {
  cleanup();
  vi.unstubAllGlobals();
  window.history.replaceState({}, '', '/');
});

it('renders the login on the root path', () => {
  const { getByText, getByPlaceholderText } = render(<App />);
  expect(getByText('Login')).toBeTruthy();
  expect(getByPlaceholderText('Contraseña').type).toBe('password');
});

it('navigates from the main page to the upload page', () => {
  window.history.replaceState({}, '', '/main');
  const { getByText, getByRole } = render(<App />);
  fireEvent.click(getByRole('link', { name: 'Subir archivos' }));
  expect(window.location.pathname).toBe('/upload-files');
  expect(getByText('Subir Archivos')).toBeTruthy();
});

it('renders a directly loaded upload route', () => {
  window.history.replaceState({}, '', '/upload-files');
  const { getByText } = render(<App />);
  expect(getByText('Subir Archivos')).toBeTruthy();
});

it('navigates from the main page to the file list', () => {
  vi.stubGlobal('fetch', vi.fn(() => new Promise(() => {})));
  window.history.replaceState({}, '', '/main');
  const { getByRole } = render(<App />);
  fireEvent.click(getByRole('link', { name: 'Lista de archivos' }));
  expect(window.location.pathname).toBe('/files');
  expect(getByRole('columnheader', { name: 'Nombre' })).toBeTruthy();
});

it('renders the file list on a directly loaded filtered route', () => {
  vi.stubGlobal('fetch', vi.fn(() => new Promise(() => {})));
  window.history.replaceState({}, '', '/files/document.pdf');
  const { getByRole } = render(<App />);
  expect(getByRole('columnheader', { name: 'Nombre' })).toBeTruthy();
});
