const catalogUrl = new URL('../data/catalog.json', import.meta.url).href;
const overridesKey = 'learnsphere-course-overrides';
const hiddenCoursesKey = 'learnsphere-hidden-courses';

function wait(ms = 220) {
  return new Promise((resolve) => window.setTimeout(resolve, ms));
}

function readJson(key, fallback) {
  try {
    const value = JSON.parse(window.localStorage.getItem(key) || 'null');
    return value ?? fallback;
  } catch {
    return fallback;
  }
}

async function readCatalog(signal) {
  await wait();
  const response = await fetch(catalogUrl, { signal, cache: 'no-store' });
  if (!response.ok) throw new Error('Course information could not be loaded.');
  const catalog = await response.json();
  const overrides = readJson(overridesKey, {});
  const hiddenIds = new Set(readJson(hiddenCoursesKey, []));
  return {
    ...catalog,
    courses: catalog.courses.map((course) => ({ ...course, ...(overrides[course.id] || {}) })).filter((course) => !hiddenIds.has(course.id)),
  };
}

export async function getCourses({ signal } = {}) {
  const catalog = await readCatalog(signal);
  return catalog.courses;
}

export async function getCourse(id, { signal } = {}) {
  const catalog = await readCatalog(signal);
  return catalog.courses.find((course) => course.id === id) || null;
}

export async function getInstructors({ signal } = {}) {
  const catalog = await readCatalog(signal);
  return catalog.instructors;
}

export async function getLearningQuote({ signal } = {}) {
  const endpoint = import.meta.env.VITE_QUOTE_API_URL;
  if (!endpoint) throw new Error('Quote service is not configured.');
  const response = await fetch(endpoint, { signal });
  if (!response.ok) throw new Error('The quote service is unavailable.');
  const result = await response.json();
  if (typeof result.quote !== 'string' || typeof result.author !== 'string') throw new Error('The quote response was incomplete.');
  return { quote: result.quote, author: result.author };
}

// This local REST-style service demonstrates create, read, update, and delete without a backend.
export async function createCourse(course) {
  const courses = await getCourses();
  if (!course?.id || courses.some((item) => item.id === course.id)) throw new Error('A course with that ID already exists.');
  const overrides = readJson(overridesKey, {});
  overrides[course.id] = course;
  window.localStorage.setItem(overridesKey, JSON.stringify(overrides));
  return course;
}

export async function updateCourse(id, changes) {
  const course = await getCourse(id);
  if (!course) throw new Error('Course not found.');
  const updatedCourse = { ...course, ...changes };
  const overrides = readJson(overridesKey, {});
  overrides[id] = updatedCourse;
  window.localStorage.setItem(overridesKey, JSON.stringify(overrides));
  return updatedCourse;
}

export async function deleteCourse(id) {
  const course = await getCourse(id);
  if (!course) return false;
  const hiddenIds = readJson(hiddenCoursesKey, []);
  window.localStorage.setItem(hiddenCoursesKey, JSON.stringify([...new Set([...hiddenIds, id])]));
  return true;
}
