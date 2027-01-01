import React from 'react';
import { render, cleanup } from '@testing-library/react';
import Login from '../Login';

afterEach(cleanup);

it('renders without crashing', () => {
  render(<Login />);
});

it('renders Remote Storage Login title', () => {
  const { getByText } = render(<Login />);
  expect(getByText('Remote Storage').tagName).toBe('H4');
  expect(getByText('Login').tagName).toBe('H4');
});

it('renders User, Password and Submit fields', () => {
  const { getByPlaceholderText, getByDisplayValue } = render(<Login />);
  expect(getByPlaceholderText('Usuario o Email').name).toBe('UsuarioEmail');
  expect(getByPlaceholderText('Contraseña').name).toBe('Clave');
  expect(getByDisplayValue('Ingresar').type).toBe('submit');
});

it('input Clave has type Password', () => {
  const { getByPlaceholderText } = render(<Login />);
  expect(getByPlaceholderText('Contraseña').type).toBe('password');
});
