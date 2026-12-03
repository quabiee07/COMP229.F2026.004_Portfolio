import { Link } from "react-router-dom";
import { useResource } from "../hooks/useResource";

/**
 * Testimonials — read from the backend. Each entry includes name, company,
 * position, and quote as required for the References page.
 */
function References() {
  const { items: references, loading, error } = useResource("references");

  return (
    <main>
      <header className="page-hero">
        <p className="section-label">References</p>
        <h1 className="section-title">What collaborators say</h1>
        <p className="page-hero-lead">
          Short testimonials from people who have referred my work or partnered
          with me on mobile products.
        </p>
      </header>

      <div className="site-main">
        <section className="section-block" aria-labelledby="references-heading">
          <div className="section-header-row">
            <div>
              <p className="section-label">Testimonials</p>
              <h2 className="section-title" id="references-heading">
                Trusted by teams shipping apps
              </h2>
            </div>
            <Link className="text-link" to="/contact">
              Request a reference ↗
            </Link>
          </div>

          {loading ? (
            <p className="projects-notice" role="status">
              Loading references…
            </p>
          ) : error || references.length === 0 ? (
            <div className="projects-notice" role={error ? "alert" : undefined}>
              <span className="projects-notice-mark" aria-hidden="true">
                {error ? "!" : "+"}
              </span>
              <h3>
                {error ? "References are unavailable" : "No references yet"}
              </h3>
              <p>
                {error ||
                  "Add a reference in the admin dashboard and it will appear here."}
              </p>
            </div>
          ) : (
            <div className="reference-grid">
              {references.map((reference) => (
                <article className="reference-card" key={reference.id}>
                  <p className="reference-quote">“{reference.testimonial}”</p>
                  <div className="reference-meta">
                    <p className="reference-name">{reference.name}</p>
                    <p className="reference-role">
                      {reference.position}, {reference.company}
                    </p>
                  </div>
                </article>
              ))}
            </div>
          )}
        </section>

        <section className="cta-band" aria-labelledby="references-cta-heading">
          <h2 className="section-title" id="references-cta-heading">
            Ready to start a conversation?
          </h2>
          <Link className="text-link" to="/contact">
            Book A Call ↗
          </Link>
        </section>
      </div>
    </main>
  );
}

export default References;
