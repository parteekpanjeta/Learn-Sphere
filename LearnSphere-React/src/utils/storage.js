import { courses } from '../data/courses.js';

export const STORAGE_KEYS = Object.freeze({
  users: 'learnsphere_users',
  currentUser: 'learnsphere_currentUser',
  cart: 'learnsphere-cart',
  enrollments: 'learnsphere-enrollments',
  theme: 'learnsphere-theme',
});

const courseIds = new Set(courses.map((course) => course.id));

export function readCourseIds(key) {
  try {
    const stored = JSON.parse(window.localStorage.getItem(key) || '[]');
    return Array.isArray(stored) ? [...new Set(stored.filter((id) => courseIds.has(id)))] : [];
  } catch {
    return [];
  }
}

export function getEnrollments() {
  return readCourseIds(STORAGE_KEYS.enrollments);
}

export function addEnrollment(id) {
  const next = [...new Set([...getEnrollments(), id])].filter((courseId) => courseIds.has(courseId));
  window.localStorage.setItem(STORAGE_KEYS.enrollments, JSON.stringify(next));
  return next;
}

export function saveEnrollments(ids) {
  const next = [...new Set(ids)].filter((id) => courseIds.has(id));
  window.localStorage.setItem(STORAGE_KEYS.enrollments, JSON.stringify(next));
  return next;
}

export function readCurrentUser() {
  try {
    const user = JSON.parse(window.localStorage.getItem(STORAGE_KEYS.currentUser) || 'null');
    return user && typeof user.name === 'string' ? user : null;
  } catch {
    return null;
  }
}
