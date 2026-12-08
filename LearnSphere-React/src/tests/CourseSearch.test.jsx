import { fireEvent, render, screen, waitFor } from '@testing-library/react';
import { MemoryRouter } from 'react-router-dom';
import { describe, expect, it, vi } from 'vitest';
import { CartProvider } from '../context/CartContext.jsx';
import { ToastProvider } from '../context/ToastContext.jsx';
import Courses from '../pages/Courses.jsx';

vi.mock('../services/courseService.js', () => ({
  getCourses: async () => [
    { id: 'ai', title: 'Advanced Generative AI', category: 'Technology', image: 'ai', duration: '12 weeks', rating: 4.9, cardDescription: 'Build useful AI workflows.' },
    { id: 'design', title: 'Strategic Product Design', category: 'Design', image: 'design', duration: '8 weeks', rating: 4.8, cardDescription: 'Turn product research into a useful design.' },
  ],
}));

describe('course search', () => {
  it('filters the fetched catalog by the debounced search text', async () => {
    render(<MemoryRouter><CartProvider><ToastProvider><Courses /></ToastProvider></CartProvider></MemoryRouter>);
    await screen.findByRole('heading', { name: 'Advanced Generative AI' });

    fireEvent.change(screen.getByRole('searchbox', { name: 'Search courses' }), { target: { value: 'product design' } });

    await waitFor(() => {
      expect(screen.getByRole('heading', { name: 'Strategic Product Design' })).toBeInTheDocument();
      expect(screen.queryByRole('heading', { name: 'Advanced Generative AI' })).not.toBeInTheDocument();
    }, { timeout: 2000 });
  });
});
