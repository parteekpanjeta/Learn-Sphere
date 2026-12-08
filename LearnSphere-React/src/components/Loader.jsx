export default function Loader({ label = 'Loading LearnSphere…' }) {
  return (
    <div className="page-loader" role="status" aria-label={label}>
      <div className="page-loader-spinner" />
      <p>{label}</p>
    </div>
  );
}
