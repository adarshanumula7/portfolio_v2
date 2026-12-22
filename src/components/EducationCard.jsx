function EducationCard({ degreeType, institution, field, timeline, metrics = [], notes = [] }) {
  return (
    <article className="edu-card spotlight-card">
      <div className="edu-card-top">
        <div>
          <span className="edu-type-badge">{degreeType}</span>
          <h4 className="edu-institution">{institution}</h4>
          <p className="edu-degree">{field}</p>
        </div>
        <span className="edu-duration">{timeline}</span>
      </div>

      {metrics.length > 0 && (
        <div className="edu-metrics-row">
          {metrics.map((metric) => (
            <div key={metric.label} className="edu-metric-box">
              <span className="edu-metric-label">{metric.label}</span>
              <span className="edu-metric-val">{metric.value}</span>
            </div>
          ))}
        </div>
      )}

      {notes.map((note, index) => (
        <p key={index} className="edu-notes">
          {note}
        </p>
      ))}
    </article>
  );
}

export default EducationCard;