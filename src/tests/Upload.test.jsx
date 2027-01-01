import React from 'react';
import { render, cleanup } from '@testing-library/react';
import Upload from '../upload/Upload';

afterEach(cleanup);

it('renders without crashing', () => {
  render(<Upload />);
});

it('renders Subir Archivos title', () => {
  const { container } = render(<Upload />);
  expect(container.querySelector('.Title').textContent).toBe('Subir Archivos');
});
