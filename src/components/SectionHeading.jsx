export default function SectionHeading({ eyebrow, title, description, action, titleAction }) {
  return (
    <div className="section-heading-row">
      <div>
        {eyebrow ? <p className="eyebrow">{eyebrow}</p> : null}
        <h2 className="section-heading">
          {title}
          {titleAction ? <span className="section-heading-title-action">{titleAction}</span> : null}
        </h2>
        {description ? <p className="section-description">{description}</p> : null}
      </div>
      {action ? <div className="section-action">{action}</div> : null}
    </div>
  );
}
