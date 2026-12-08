import { memo } from 'react';
import { Link } from 'react-router-dom';

const money = new Intl.NumberFormat('en-US', { style: 'currency', currency: 'USD', maximumFractionDigits: 0 });

function CourseCard({ course, image, onAddToCart }) {
  const imageClass = image?.position || course.image;

  return (
    <article className="course-card">
      <div className={`course-image image-${imageClass}`} style={image?.path ? { backgroundImage: `url("${image.path}")` } : undefined} role="img" aria-label={`${course.title} course image`} />
      <div className="course-content">
        <p className="course-meta">{course.category} · {course.duration} · ★ {course.rating}</p>
        <h3>{course.title}</h3>
        <p>{course.cardDescription}</p>
        <div className="course-bottom"><strong>{money.format(course.price)}</strong><div className="course-actions"><Link to={`/courses/${course.id}`}>Learn more</Link><button className="cart-add-button" type="button" onClick={() => onAddToCart(course)}>Add to cart</button></div></div>
      </div>
    </article>
  );
}

export default memo(CourseCard);
