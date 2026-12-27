import { render, screen } from '@testing-library/react';
import { describe, expect, it, vi } from 'vitest';
import App from './App';

describe('Clube do Livro', () => {
  it('mostra título, edição 2026 e rodapé com Instagram', async () => {
    vi.stubGlobal('fetch', vi.fn(() => Promise.resolve({ ok: true, json: () => Promise.resolve({}) })));
    render(<App />);
    expect(screen.getByRole('heading', { level: 1, name: /Clube do Livro Prioli e Karnal/i })).toBeInTheDocument();
    expect(screen.getByRole('heading', { level: 2, name: /Edição 2026/i })).toBeInTheDocument();
    expect(screen.getByText(/Orgulho e Preconceito/i)).toBeInTheDocument();
    expect(screen.getByLabelText(/Instagram @laboratorio.maker/i)).toBeInTheDocument();
  });
});
