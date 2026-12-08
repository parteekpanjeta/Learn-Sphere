export default function InstructorCard({ instructor, compact = false }) {
  return (
    <article className="instructor-card">
      <div className={`portrait ${instructor.portrait}`} role="img" aria-label={instructor.name} />
      <div className="instructor-info">
        {compact ? <><h3>{instructor.name}</h3><p>{instructor.homeRole}</p></> : <><p className="eyebrow">{instructor.specialty}</p><h3>{instructor.name}</h3><p>{instructor.role}</p></>}
      </div>
    </article>
  );
}
