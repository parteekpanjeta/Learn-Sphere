import { useLayoutEffect } from 'react';
import { useLocation } from 'react-router-dom';
import aboutCss from '../styles/about.css?inline';
import cartCss from '../styles/cart.css?inline';
import checkoutCss from '../styles/checkout.css?inline';
import contactCss from '../styles/contact.css?inline';
import courseDetailsCss from '../styles/course-details.css?inline';
import coursesCss from '../styles/courses.css?inline';
import homeCss from '../styles/index.css?inline';
import instructorsCss from '../styles/instructors.css?inline';
import loginCss from '../styles/login.css?inline';
import myCoursesCss from '../styles/my-courses.css?inline';
import profileCss from '../styles/profile-menu.css?inline';
import signupCss from '../styles/signup.css?inline';
import themeCss from '../styles/site-theme.css?inline';

function cssForPath(pathname) {
  if (pathname === '/about') return aboutCss;
  if (pathname === '/courses') return coursesCss;
  if (pathname.startsWith('/courses/')) return courseDetailsCss;
  if (pathname === '/instructors') return instructorsCss;
  if (pathname === '/contact') return contactCss;
  if (pathname === '/login') return loginCss;
  if (pathname === '/signup') return signupCss;
  if (pathname === '/cart') return coursesCss;
  if (pathname === '/checkout') return `${coursesCss}\n${checkoutCss}`;
  if (pathname === '/my-courses') return `${coursesCss}\n${myCoursesCss}`;
  return homeCss;
}

export default function PageStyles() {
  const { pathname } = useLocation();
  const pageCss = cssForPath(pathname);

  useLayoutEffect(() => {
    const style = document.createElement('style');
    style.dataset.learnspherePageStyles = 'true';
    // The legacy HTML loaded the page stylesheet first, then the shared theme/cart/profile styles.
    style.textContent = `${pageCss}\n${themeCss}\n${cartCss}\n${profileCss}`;
    document.head.append(style);
    return () => style.remove();
  }, [pageCss]);

  return null;
}
