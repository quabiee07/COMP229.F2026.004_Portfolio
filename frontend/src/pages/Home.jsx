import { useState } from "react";
import { Link, useLocation } from "react-router-dom";
import portraitImage from "../assets/images/Ebuka.JPG";
import projectThumbA from "../assets/images/stela-screenshot.jpg";
import projectThumbB from "../assets/images/Bosscab-agent-screenshot.jpg";
import projectThumbC from "../assets/images/my-cross-river-screenshot.jpg";
import {
  clearContactSubmission,
  readContactSubmission,
} from "../constants/contactStorage";
import { useResource } from "../hooks/useResource";

const FALLBACK_THUMBS = [projectThumbA, projectThumbB, projectThumbC];

function getYear(value) {
  if (!value) return "";
  const date = new Date(value);
  return Number.isNaN(date.getTime()) ? "" : String(date.getFullYear());
}

/**
 * Home page — welcome hero, mission, featured work preview.
 * Also surfaces a confirmation banner after a successful Contact form submit.
 */
function Home() {
  const location = useLocation();
  const { items: projects, loading: projectsLoading, error: projectsError } =
    useResource("projects");
  const [dismissedLocationKey, setDismissedLocationKey] = useState(null);
  const featuredWorks = projects.slice(0, 3);

  const shouldShowSubmissionBanner =
    Boolean(location.state?.contactSubmitted) &&
    location.key !== dismissedLocationKey;

  const contactSubmission = shouldShowSubmissionBanner
    ? readContactSubmission()
    : null;

  function handleDismissSubmission() {
    clearContactSubmission();
    setDismissedLocationKey(location.key);
  }

  return (
    <main>
      {contactSubmission ? (
        <div className="submission-banner" role="status">
          <div className="submission-banner-inner">
            <p>
              Thanks, <strong>{contactSubmission.firstName}</strong>. Your
              message was captured and you’re back on the home page.
            </p>
            <p className="submission-banner-meta">
              {contactSubmission.emailAddress} · {contactSubmission.contactNumber}
            </p>
            <button
              className="btn btn-secondary"
              type="button"
              onClick={handleDismissSubmission}
            >
              Dismiss
            </button>
          </div>
        </div>
      ) : null}

      {/* Hero: Hello + intro left, grayscale portrait right */}
      <section className="home-hero" aria-labelledby="hero-greeting">
        <div className="hero-copy">
          <div className="hero-stats" aria-label="Highlights">
            <div>
              <span className="hero-stat-value">+20</span>
              <span className="hero-stat-label">Apps shipped</span>
            </div>
            <div>
              <span className="hero-stat-value">5+</span>
              <span className="hero-stat-label">Years building mobile</span>
            </div>
          </div>

          <div>
            <h1 className="hero-greeting" id="hero-greeting">
              Hello
            </h1>
            <p className="hero-intro">
              — I’m Kingsley, a mobile engineer who ships stable apps with clean
              architecture and lasting performance.
            </p>
            <div className="btn-group">
              <Link className="btn btn-primary" to="/about">
                About Me
              </Link>
              <Link className="btn btn-secondary" to="/projects">
                View Projects
              </Link>
            </div>
          </div>

          <a className="hero-scroll" href="#mission">
            Scroll down ↓
          </a>
        </div>

        <div className="hero-media">
          <img
            src={portraitImage}
            alt="Portrait of Kingsley Ihekwaba"
            width="800"
            height="1000"
            fetchPriority="high"
            decoding="async"
          />
        </div>
      </section>

      <div className="site-main">
        <section
          className="section-block mission-grid"
          id="mission"
          aria-labelledby="mission-heading"
        >
          <div className="mission-copy">
            <p className="section-label">Mission</p>
            <h2 className="section-title" id="mission-heading">
              What I stand for
            </h2>
            <p className="section-lead">
              My mission is to ship mobile software that is clear, stable, and
              built to last — prioritizing thoughtful architecture over trendy
              noise, and reliable performance over decorative complexity.
            </p>
            <p className="section-lead">
              Explore <Link to="/about">my background</Link>,{" "}
              <Link to="/projects">selected projects</Link>, or{" "}
              <Link to="/contact">get in touch</Link>.
            </p>
          </div>

          <aside className="stat-card" aria-label="Impact highlight">
            <p className="section-label">Focus</p>
            <p className="stat-card-value">iOS · Android</p>
            <p className="stat-card-caption">
              Native and cross-platform delivery with architecture that stays
              maintainable after launch.
            </p>
          </aside>
        </section>

        <section className="section-block" aria-labelledby="works-heading">
          <div className="section-header-row">
            <div>
              <p className="section-label">Portfolio</p>
              <h2 className="section-title" id="works-heading">
                Latest works
              </h2>
            </div>
            <Link className="text-link" to="/projects">
              View more →
            </Link>
          </div>

          {projectsLoading ? (
            <p className="projects-notice" role="status">
              Loading latest works…
            </p>
          ) : projectsError || featuredWorks.length === 0 ? (
            <div className="projects-notice" role={projectsError ? "alert" : undefined}>
              <span className="projects-notice-mark" aria-hidden="true">
                {projectsError ? "!" : "+"}
              </span>
              <h3>
                {projectsError ? "Projects are unavailable" : "No projects yet"}
              </h3>
              <p>
                {projectsError ||
                  "Add a project in the admin dashboard and it will appear here."}
              </p>
            </div>
          ) : (
            <div className="card-grid">
              {featuredWorks.map((work, index) => (
                <Link className="work-card" to="/projects" key={work.id}>
                  <div className="work-card-media">
                    <img
                      src={work.image || FALLBACK_THUMBS[index % FALLBACK_THUMBS.length]}
                      alt=""
                      width="800"
                      height="560"
                      loading="lazy"
                      decoding="async"
                    />
                    <div className="work-card-action" aria-hidden="true">
                      <span>↗</span>
                    </div>
                  </div>
                  <h3 className="work-card-title">{work.title}</h3>
                  <p className="work-card-meta">
                    <span className="tag tag-dark">Project</span>{" "}
                    {getYear(work.completion) || "Case study"}
                  </p>
                </Link>
              ))}
            </div>
          )}
        </section>

        <section className="cta-band" aria-labelledby="cta-heading">
          <h2 className="section-title" id="cta-heading">
            Got a vision? Let’s bring it to life.
          </h2>
          <p className="section-lead cta-band-lead">
            Open to product teams who need a mobile engineer focused on shipping
            stable apps.
          </p>
          <Link className="text-link" to="/contact">
            Book A Call ↗
          </Link>
        </section>
      </div>
    </main>
  );
}

export default Home;
