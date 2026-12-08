import { STORAGE_KEYS } from '../utils/storage.js';

const sampleUsers = [{ id: 'sample-user-001', name: 'Sample Learner', email: 'sample@learnsphere.edu', password: 'LearnSphere123' }];

async function fetchSeedUsers() {
  try {
    const response = await fetch('/data/users.json', { cache: 'no-store' });
    if (response.ok) {
      const users = await response.json();
      if (Array.isArray(users)) return users;
    }
  } catch {
    // Keep the original sample account usable if the seed request is unavailable.
  }
  return sampleUsers;
}

function parseSavedUsers(raw) {
  const users = JSON.parse(raw);
  if (!Array.isArray(users)) throw new Error('Saved user data is invalid.');
  return users;
}

export async function getUsersForSignup() {
  const saved = window.localStorage.getItem(STORAGE_KEYS.users);
  if (saved !== null) return parseSavedUsers(saved);
  const seedUsers = await fetchSeedUsers();
  window.localStorage.setItem(STORAGE_KEYS.users, JSON.stringify(seedUsers));
  return seedUsers;
}

export async function getUsersForLogin() {
  const saved = window.localStorage.getItem(STORAGE_KEYS.users);
  if (saved !== null) {
    const users = parseSavedUsers(saved);
    if (users.length > 0) return users;
  }
  const seedUsers = await fetchSeedUsers();
  window.localStorage.setItem(STORAGE_KEYS.users, JSON.stringify(seedUsers));
  return seedUsers;
}

export async function createAccount(values) {
  const users = await getUsersForSignup();
  const email = values.email.trim().toLowerCase();
  if (users.some((user) => typeof user.email === 'string' && user.email.trim().toLowerCase() === email)) {
    throw new Error('An account with this email already exists.');
  }
  const id = window.crypto?.randomUUID?.() || `user-${Date.now()}-${Math.random().toString(36).slice(2, 10)}`;
  const created = { id, name: values.name.trim(), email, password: values.password };
  window.localStorage.setItem(STORAGE_KEYS.users, JSON.stringify([...users, created]));
  return { id, name: created.name, email: created.email };
}

export async function authenticate(values) {
  const users = await getUsersForLogin();
  const email = values.email.trim().toLowerCase();
  const found = users.find((user) => user && typeof user.email === 'string' && user.email.trim().toLowerCase() === email && user.password === values.password);
  if (!found) throw new Error('Invalid email or password.');
  return { id: found.id, name: found.name, email: found.email.trim().toLowerCase() };
}
