import { lazy, Suspense } from 'react';
import { Navigate, Route, Routes, useLocation } from 'react-router-dom';
import Layout from './components/Layout.jsx';
import Loader from './components/Loader.jsx';
import ProtectedRoute from './routes/ProtectedRoute.jsx';

// React.lazy splits each page into a route-level bundle.
const Home = lazy(() => import('./pages/Home.jsx'));
const About = lazy(() => import('./pages/About.jsx'));
const Courses = lazy(() => import('./pages/Courses.jsx'));
const CourseDetails = lazy(() => import('./pages/CourseDetails.jsx'));
const Instructors = lazy(() => import('./pages/Instructors.jsx'));
const Contact = lazy(() => import('./pages/Contact.jsx'));
const Login = lazy(() => import('./pages/Login.jsx'));
const Signup = lazy(() => import('./pages/Signup.jsx'));
const Cart = lazy(() => import('./pages/Cart.jsx'));
const Checkout = lazy(() => import('./pages/Checkout.jsx'));
const MyCourses = lazy(() => import('./pages/MyCourses.jsx'));
const NotFound = lazy(() => import('./pages/NotFound.jsx'));

function LazyPage({ children }) {
  return <Suspense fallback={<Loader label="Loading page…" />}>{children}</Suspense>;
}

export default function App() {
  return (
    <Routes>
      <Route element={<Layout />}>
        <Route index element={<LazyPage><Home /></LazyPage>} />
        <Route path="about" element={<LazyPage><About /></LazyPage>} />
        <Route path="courses" element={<LazyPage><Courses /></LazyPage>} />
        <Route path="courses/:id" element={<LazyPage><CourseDetails /></LazyPage>} />
        <Route path="course-details.html" element={<LegacyCourseRedirect />} />
        <Route path="instructors" element={<LazyPage><Instructors /></LazyPage>} />
        <Route path="contact" element={<LazyPage><Contact /></LazyPage>} />
        <Route path="login" element={<LazyPage><Login /></LazyPage>} />
        <Route path="signup" element={<LazyPage><Signup /></LazyPage>} />
        <Route path="cart" element={<LazyPage><Cart /></LazyPage>} />
        <Route path="checkout" element={<ProtectedRoute><LazyPage><Checkout /></LazyPage></ProtectedRoute>} />
        <Route path="my-courses" element={<ProtectedRoute><LazyPage><MyCourses /></LazyPage></ProtectedRoute>} />
        <Route path="*" element={<LazyPage><NotFound /></LazyPage>} />
      </Route>
    </Routes>
  );
}

function LegacyCourseRedirect() {
  const location = useLocation();
  const id = new URLSearchParams(location.search).get('id') || 'ai';
  return <Navigate to={`/courses/${encodeURIComponent(id)}`} replace />;
}
