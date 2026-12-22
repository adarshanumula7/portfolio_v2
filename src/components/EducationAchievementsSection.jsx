import { educationSectionData } from "../data/portfolioData";
import EducationCard from "./EducationCard";
import AchievementCard from "./AchievementCard";

function EducationAchievementsSection({ id }) {
  const { education, achievements } = educationSectionData;

  return (
    <section id={id} className="section">
      <div className="portfolio-container">
        <div className="section-header">
          <span className="section-eyebrow">{educationSectionData.eyebrow}</span>
          <h2 className="section-title">{educationSectionData.heading}</h2>
        </div>

        <div className="edu-achieve-grid">
          <div className="edu-column">
            <h3 className="column-heading">Academic Degree</h3>
            <EducationCard
              degreeType={education.degreeType}
              institution={education.institution}
              field={education.field}
              timeline={education.timeline}
              metrics={education.metrics}
              notes={education.notes}
            />
          </div>

          <div className="achieve-column">
            <h3 className="column-heading">Competitive Examinations &amp; Honors</h3>
            <div className="achieve-list">
              {achievements.map((item) => (
                <AchievementCard
                  key={item.id}
                  highlight={item.highlight}
                  heading={item.heading}
                  description={item.description}
                />
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

export default EducationAchievementsSection;