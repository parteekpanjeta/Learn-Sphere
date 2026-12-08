import { useCallback, useEffect, useMemo, useReducer } from 'react';
import { CartContext } from './cartContext.js';
import { courses } from '../data/courses.js';

const CART_KEY = 'learnsphere-cart';
const validCourseIds = new Set(courses.map((course) => course.id));

function readCart() {
  try {
    const value = JSON.parse(window.localStorage.getItem(CART_KEY) || '[]');
    return Array.isArray(value) ? [...new Set(value.filter((id) => validCourseIds.has(id)))] : [];
  } catch {
    return [];
  }
}

function cartReducer(state, action) {
  switch (action.type) {
    case 'ADD':
      return state.includes(action.id) ? state : [...state, action.id];
    case 'REMOVE':
      return state.filter((id) => id !== action.id);
    case 'CLEAR':
      return [];
    case 'SYNC':
      return action.ids;
    default:
      return state;
  }
}

export function CartProvider({ children }) {
  const [ids, dispatch] = useReducer(cartReducer, undefined, readCart);

  const addItem = useCallback((id) => dispatch({ type: 'ADD', id }), []);
  const removeItem = useCallback((id) => dispatch({ type: 'REMOVE', id }), []);
  const clearCart = useCallback(() => dispatch({ type: 'CLEAR' }), []);

  // Cart and authentication are global; open dialogs, tabs, and form fields stay local to their page.
  const items = useMemo(() => courses.filter((course) => ids.includes(course.id)), [ids]);
  const total = useMemo(() => items.reduce((sum, course) => sum + course.price, 0), [items]);

  useEffect(() => {
    try {
      window.localStorage.setItem(CART_KEY, JSON.stringify(ids));
    } catch {
      // Keep cart changes in memory if localStorage is blocked.
    }
  }, [ids]);

  useEffect(() => {
    const syncFromAnotherTab = (event) => {
      if (event.key === CART_KEY) dispatch({ type: 'SYNC', ids: readCart() });
    };
    window.addEventListener('storage', syncFromAnotherTab);
    return () => window.removeEventListener('storage', syncFromAnotherTab);
  }, []);

  const value = useMemo(() => ({ ids, items, total, addItem, removeItem, clearCart }), [ids, items, total, addItem, removeItem, clearCart]);
  return <CartContext.Provider value={value}>{children}</CartContext.Provider>;
}

