import catalog from './catalog.json';

export const courses = catalog.courses;
export const courseById = Object.fromEntries(courses.map((course) => [course.id, course]));
