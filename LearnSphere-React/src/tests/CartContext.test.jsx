import { fireEvent, render, screen } from '@testing-library/react';
import { describe, expect, it } from 'vitest';
import { CartProvider } from '../context/CartContext.jsx';
import { useCart } from '../hooks/useCart.js';

function CartControls() {
  const { items, total, addItem, removeItem } = useCart();
  return (
    <>
      <p>Items: {items.length}</p>
      <p>Total: {total}</p>
      <button type="button" onClick={() => addItem('ai')}>Add AI</button>
      <button type="button" onClick={() => removeItem('ai')}>Remove AI</button>
    </>
  );
}

describe('CartContext', () => {
  it('adds and removes courses while keeping the total and localStorage in sync', () => {
    render(<CartProvider><CartControls /></CartProvider>);

    fireEvent.click(screen.getByRole('button', { name: 'Add AI' }));
    expect(screen.getByText('Items: 1')).toBeInTheDocument();
    expect(screen.getByText('Total: 899')).toBeInTheDocument();
    expect(JSON.parse(window.localStorage.getItem('learnsphere-cart'))).toEqual(['ai']);

    fireEvent.click(screen.getByRole('button', { name: 'Remove AI' }));
    expect(screen.getByText('Items: 0')).toBeInTheDocument();
    expect(screen.getByText('Total: 0')).toBeInTheDocument();
    expect(JSON.parse(window.localStorage.getItem('learnsphere-cart'))).toEqual([]);
  });
});
