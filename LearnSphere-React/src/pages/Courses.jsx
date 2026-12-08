import { useCallback, useMemo, useState } from 'react';
import CourseCard from '../components/CourseCard.jsx';
import ErrorMessage from '../components/ErrorMessage.jsx';
import Loader from '../components/Loader.jsx';
import SearchBar from '../components/SearchBar.jsx';
import { useCart } from '../hooks/useCart.js';
import { useDebounce } from '../hooks/useDebounce.js';
import { useFetch } from '../hooks/useFetch.js';
import { useToast } from '../hooks/useToast.js';
import { getCourses } from '../services/courseService.js';
import { images } from '../data/images.js';

const categories = ['All', 'Technology', 'Design', 'Leadership', 'Business'];
const pageSize = 4;

export default function Courses() {
  const [search, setSearch] = useState('');
  const [category, setCategory] = useState('All');
  const [sort, setSort] = useState('featured');
  const [page, setPage] = useState(1);
  const debouncedSearch = useDebounce(search, 250);
  const fetchCourses = useCallback(({ signal }) => getCourses({ signal }), []);
  const { data, loading, error, retry } = useFetch(fetchCourses);
  const { addItem, ids } = useCart();
  const { showToast } = useToast();
  const allCourses = useMemo(() => data || [], [data]);

  // Search, category filtering, and sorting are derived from the fetched list.
  const visibleCourses = useMemo(() => {
    const query = debouncedSearch.trim().toLocaleLowerCase();
    const matching = allCourses.filter((course) => {
      const matchesCategory = category === 'All' || course.category === category;
      const text = `${course.title} ${course.category} ${course.cardDescription} ${course.searchText}`.toLocaleLowerCase();
      return matchesCategory && (!query || text.includes(query));
    });
    return matching.sort((a, b) => {
      if (sort === 'price-low') return a.price - b.price;
      if (sort === 'price-high') return b.price - a.price;
      if (sort === 'rating') return b.rating - a.rating;
      return allCourses.findIndex((course) => course.id === a.id) - allCourses.findIndex((course) => course.id === b.id);
    });
  }, [allCourses, category, debouncedSearch, sort]);

  const pageCount = Math.max(1, Math.ceil(visibleCourses.length / pageSize));
  const pageCourses = useMemo(() => visibleCourses.slice((page - 1) * pageSize, page * pageSize), [page, visibleCourses]);
  const handleSearch = useCallback((event) => { setSearch(event.target.value); setPage(1); }, []);
  const handleCategory = useCallback((nextCategory) => { setCategory(nextCategory); setPage(1); }, []);
  const handleSort = useCallback((event) => { setSort(event.target.value); setPage(1); }, []);
  const handleAddToCart = useCallback((course) => {
    const alreadyAdded = ids.includes(course.id);
    addItem(course.id);
    showToast(alreadyAdded ? `${course.title} is already in your cart.` : `${course.title} added to your cart.`);
  }, [addItem, ids, showToast]);

  return (
    <>
      <section className="page-heading"><div className="container page-heading-grid"><div><h1>Explore Courses</h1><p>Choose a course and start building your next skill.</p></div></div></section>
      <div className="container filters" role="group" aria-label="Filter courses by category">
        {categories.map((item) => <button key={item} type="button" className={category === item ? 'active' : ''} aria-pressed={category === item} onClick={() => handleCategory(item)}>{item}</button>)}
      </div>
      <div className="container search-tools">
        <SearchBar value={search} onChange={handleSearch} />
        <div className="sort-control"><label htmlFor="course-sort">Sort courses</label><select id="course-sort" value={sort} onChange={handleSort}><option value="featured">Featured</option><option value="rating">Top rated</option><option value="price-low">Price: low to high</option><option value="price-high">Price: high to low</option></select></div>
      </div>
      <section id="courses" className="section">
        <div className="container">
          {loading && <Loader label="Loading courses…" />}
          {!loading && error && <ErrorMessage message={error} onRetry={retry} />}
          {!loading && !error && visibleCourses.length === 0 && <p className="search-status" role="status">No courses found</p>}
          {!loading && !error && pageCourses.length > 0 && <div className="course-grid" id="course-list">{pageCourses.map((course) => {
            const image = images.find((item) => item.id === course.id);
            return <CourseCard key={course.id} course={course} image={image} onAddToCart={handleAddToCart} />;
          })}</div>}
          {!loading && !error && pageCount > 1 && <nav className="pagination" aria-label="Course pages">{Array.from({ length: pageCount }, (_, index) => index + 1).map((pageNumber) => <button key={pageNumber} type="button" aria-current={page === pageNumber ? 'page' : undefined} onClick={() => setPage(pageNumber)}>{pageNumber}</button>)}</nav>}
        </div>
      </section>
    </>
  );
}
