function AchievementCard({ highlight, heading, description }) {
  return (
    <article className="achieve-card spotlight-card">
      <div className="achieve-rank-badge">{highlight}</div>
      <div className="achieve-body">
        <h4 className="achieve-title">{heading}</h4>
        <p className="achieve-desc">{description}</p>
      </div>
    </article>
  );
}

export default AchievementCard;