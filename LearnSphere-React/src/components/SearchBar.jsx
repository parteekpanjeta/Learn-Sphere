export default function SearchBar({ value, onChange, label = 'Search courses', placeholder = 'Search by course, skill, or topic' }) {
  return (
    <div className="course-search">
      <label htmlFor="course-search-input">{label}</label>
      <input id="course-search-input" type="search" placeholder={placeholder} autoComplete="off" aria-controls="course-list" value={value} onChange={onChange} />
    </div>
  );
}
