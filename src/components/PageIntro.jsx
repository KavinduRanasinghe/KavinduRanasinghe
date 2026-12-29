export default function PageIntro({ eyebrow = 'PORTFOLIO', title, description }) {
  return (
    <div className="page-intro">
      <p className="eyebrow">{eyebrow}</p>
      <h1>{title}</h1>
      {description ? <p className="page-intro-copy">{description}</p> : null}
    </div>
  );
}
