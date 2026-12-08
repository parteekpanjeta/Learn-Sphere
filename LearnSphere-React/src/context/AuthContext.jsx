import { useCallback, useMemo, useReducer } from 'react';
import { AuthContext } from './authContext.js';
import { authenticate, createAccount } from '../services/authService.js';

const CURRENT_USER_KEY = 'learnsphere_currentUser';

function readCurrentUser() {
  try {
    const user = JSON.parse(window.localStorage.getItem(CURRENT_USER_KEY) || 'null');
    return user && typeof user.name === 'string' && user.name.trim() ? user : null;
  } catch {
    return null;
  }
}

function authReducer(state, action) {
  switch (action.type) {
    case 'SIGNED_IN':
      return { ...state, user: action.user };
    case 'SIGNED_OUT':
      return { ...state, user: null };
    default:
      return state;
  }
}

export function AuthProvider({ children }) {
  const [state, dispatch] = useReducer(authReducer, { user: readCurrentUser() });

  const setUser = useCallback((user) => {
    try {
      if (user) window.localStorage.setItem(CURRENT_USER_KEY, JSON.stringify(user));
      else window.localStorage.removeItem(CURRENT_USER_KEY);
    } catch {
      // Authentication remains available for this tab if storage is unavailable.
    }
    dispatch({ type: user ? 'SIGNED_IN' : 'SIGNED_OUT', user });
  }, []);

  const login = useCallback(async (credentials) => {
    const user = await authenticate(credentials);
    setUser(user);
    return user;
  }, [setUser]);

  const signup = useCallback(async (details) => {
    const user = await createAccount(details);
    setUser(user);
    return user;
  }, [setUser]);

  const value = useMemo(() => ({ user: state.user, setUser, login, signup }), [state.user, setUser, login, signup]);
  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}

