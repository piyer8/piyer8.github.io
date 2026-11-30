import { Link, useNavigate } from 'react-router-dom';
import './WorkCard.css';

function WorkCard({ eyebrow, title, description, thumbnail, path, accent, liveUrl }) {
  const navigate = useNavigate();

  function handleClick(e) {
    e.preventDefault();
    const main = document.querySelector('.main-content');
    if (main) {
      main.style.transition = 'opacity 250ms ease, transform 250ms ease';
      main.style.opacity = '0';
      main.style.transform = 'translateY(-8px)';
    }
    setTimeout(() => navigate(path), 260);
  }

  return (
    <div className="wc">
      <div className="wc-thumb">
        <img src={thumbnail} alt={title} />
      </div>
      <div className="wc-body">
        <span className="wc-eyebrow">{eyebrow}</span>
        <h3 className="wc-title">{title}</h3>
        <p className="wc-desc">{description}</p>
        <div className="wc-actions">
          <Link
            to={path}
            onClick={handleClick}
            className="wc-btn wc-btn--primary"
            style={{ '--wc-accent': accent }}
          >
            View Case study
          </Link>
          {liveUrl && (
            <a
              href={liveUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="wc-btn wc-btn--outline"
            >
              View Live
            </a>
          )}
        </div>
      </div>
    </div>
  );
}

export default WorkCard;
