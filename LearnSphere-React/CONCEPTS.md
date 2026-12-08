# React concepts used in LearnSphere

## React fundamentals

- JSX and functional components — `src/pages/*.jsx` and `src/components/*.jsx` render the application as React components.
- Component architecture, props, and children — `src/components/Layout.jsx` composes Navbar, Outlet, Footer, and CartWidget; reusable cards, inputs, buttons, and modal receive props and children.
- State and event handling — `src/pages/Courses.jsx`, `src/pages/Login.jsx`, and `src/pages/Signup.jsx` keep interactive values in component state and update them from event handlers.
- Controlled forms — `src/pages/Contact.jsx`, `src/pages/Login.jsx`, `src/pages/Signup.jsx`, and `src/pages/Checkout.jsx` bind field values to state.
- Conditional rendering — pages show loaders, retryable errors, empty-cart states, logged-in navigation, and purchase feedback from state.
- Lists and keys — `src/pages/Courses.jsx`, `src/pages/MyCourses.jsx`, `src/pages/CourseDetails.jsx`, `src/context/ToastContext.jsx`, and `src/components/Layout.jsx` render data with `.map()` and stable IDs.
- Lifting state and prop drilling — `src/pages/Courses.jsx` owns search/category/sort state and passes values and callbacks to SearchBar and CourseCard.

## Hooks

- `useState` — `src/pages/Courses.jsx`, `src/pages/Checkout.jsx`, and `src/components/CartWidget.jsx` keep local page and UI state.
- `useEffect` — `src/hooks/useFetch.js`, `src/hooks/useLocalStorage.js`, `src/context/CartContext.jsx`, and `src/components/ProfileMenu.jsx` synchronize network, storage, and document events.
- `useRef` — `src/pages/Login.jsx`, `src/pages/Signup.jsx`, `src/pages/Contact.jsx`, and `src/components/Modal.jsx` focus invalid fields or the dialog action.
- `useMemo` — `src/pages/Courses.jsx` derives filtered/sorted/paginated results; `src/pages/MyCourses.jsx` derives course totals and summaries.
- `useCallback` — page handlers passed to CourseCard, SearchBar, and form components keep stable references.
- Custom hooks — `src/hooks/useAuth.js`, `useCart.js`, `useDebounce.js`, `useFetch.js`, `useLocalStorage.js`, `useTheme.js`, and `useToast.js` wrap shared state and behavior.

## Routing

- Browser history and route matching — `src/main.jsx` uses BrowserRouter and `src/App.jsx` defines Routes and Route entries.
- Nested route with Outlet — `src/components/Layout.jsx` renders child routes through Outlet.
- Links and active navigation — `src/components/Navbar.jsx` uses NavLink; page cards and calls to action use Link.
- Dynamic routes and navigation — `src/pages/CourseDetails.jsx` reads `:id` with useParams; auth and cart flows use useNavigate.
- Protected routes and return destination — `src/routes/ProtectedRoute.jsx` records the requested location and redirects logged-out visitors to Login.
- 404 and legacy URL handling — `src/pages/NotFound.jsx` handles unknown paths; `src/App.jsx` redirects the original query-string course URL.

## State and persistence

- AuthContext with useReducer — `src/context/AuthContext.jsx` manages the signed-in profile across pages.
- CartContext with useReducer — `src/context/CartContext.jsx` keeps cart IDs and totals global and persists the existing `learnsphere-cart` key.
- ThemeContext — `src/context/ThemeContext.jsx` shares the `learnsphere-theme` preference.
- Global vs local state — auth, cart, and theme are shared; form drafts, open dropdowns, active tabs, and confirmation dialogs stay local to the component that owns them.
- LocalStorage helper — `src/hooks/useLocalStorage.js` and `src/utils/storage.js` preserve the legacy keys and tolerate blocked browser storage.

## Forms and UI patterns

- Reusable input, button, error, and loader — `src/components/Input.jsx`, `Button.jsx`, `ErrorMessage.jsx`, and `Loader.jsx`.
- Validation — `src/utils/validators.js` holds login, signup, contact, and checkout rules; forms display inline errors and focus the first invalid control.
- CAPTCHA — `src/components/Captcha.jsx` creates and verifies six-character uppercase alphanumeric challenges.
- Modal, toast, and dropdown — `src/components/Modal.jsx`, `src/components/Toast.jsx` with `src/context/ToastContext.jsx`, and `src/components/ProfileMenu.jsx`.
- Course tabs — `src/pages/CourseDetails.jsx` switches between learning outcomes and curriculum.
- Search, filter, sort, and pagination — `src/pages/Courses.jsx` with `src/components/SearchBar.jsx` and `src/hooks/useDebounce.js`.

## Data and performance

- Shared catalog data — `src/data/catalog.json`, re-exported by `src/data/courses.js` and `src/data/instructors.js`.
- Fetch and async/await — `src/services/courseService.js` fetches the local JSON catalog, applies a small delay, and exposes course/instructor reads plus local CRUD examples.
- Loading, retry, and errors — `src/hooks/useFetch.js` powers course and faculty loading states; `src/components/ErrorMessage.jsx` provides retry actions.
- Third-party API — `src/services/courseService.js` fetches an optional public quote for the existing home testimonial, with the original quote as a fallback.
- Route-level code splitting — `src/App.jsx` loads pages with React.lazy and Suspense.
- Memoized course cards — `src/components/CourseCard.jsx` uses React.memo.
