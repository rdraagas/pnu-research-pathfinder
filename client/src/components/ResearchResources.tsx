import { researchResources } from "../data/resources";

function ResearchResources() {
  return (
    <section className="resources">
      <div className="result-card">
        <span className="section-label">Where to Search</span>

        <h2>Continue your literature search</h2>

        <p className="resources-intro">
          Use these research platforms to find academic literature related
          to your topic. Access may depend on your PNU account, campus,
          or library subscription.
        </p>

        <div className="resource-grid">
          {researchResources.map((resource) => (
            <article className="resource-card" key={resource.name}>
              <div className="resource-top">
                <span className="resource-badge">
                  {resource.access}
                </span>
              </div>

              <h3>{resource.name}</h3>

              <p>{resource.description}</p>

              <a
                href={resource.url}
                target="_blank"
                rel="noreferrer"
              >
                Open Resource →
              </a>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

export default ResearchResources;