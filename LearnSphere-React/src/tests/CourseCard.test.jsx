import { fireEvent, render, screen } from '@testing-library/react';
import { MemoryRouter } from 'react-router-dom';
import { describe, expect, it, vi } from 'vitest';
import CourseCard from '../components/CourseCard.jsx';

const course = {
  id: 'ai',
  title: 'Advanced Generative AI',
  category: 'Technology',
  duration: '12 weeks',
  rating: 4.9,
  image: 'ai',
  cardDescription: 'Build useful AI workflows.',
  price: 899,
};

describe('CourseCard', () => {
  it('renders course information and sends the selected course to the cart handler', () => {
    const onAddToCart = vi.fn();
    render(<MemoryRouter><CourseCard course={course} onAddToCart={onAddToCart} /></MemoryRouter>);

    expect(screen.getByRole('heading', { name: course.title })).toBeInTheDocument();
    expect(screen.getByText('$899')).toBeInTheDocument();
    fireEvent.click(screen.getByRole('button', { name: 'Add to cart' }));
    expect(onAddToCart).toHaveBeenCalledWith(course);
  });
});
