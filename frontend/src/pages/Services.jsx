import { Link } from "react-router-dom";
import serviceIos from "../assets/images/service-ios.svg";
import serviceAndroid from "../assets/images/service-android.svg";
import serviceCross from "../assets/images/service-cross.svg";
import servicePerformance from "../assets/images/service-performance.svg";
import { useResource } from "../hooks/useResource";

const SERVICE_ICONS = [serviceIos, serviceAndroid, serviceCross, servicePerformance];

/**
 * Services offered as a mobile engineer — reading title + description from
 * the backend and pairing each entry with a decorative icon from the assets.
 */
function Services() {
  const { items: services, loading, error } = useResource("services");

  return (
    <main>
      <header className="page-hero">
        <p className="section-label">Services</p>
        <h1 className="section-title">How I can help</h1>
        <p className="page-hero-lead">
          Practical mobile engineering support — from greenfield apps to
          stabilizing products already in the stores.
        </p>
      </header>

      <div className="site-main">
        <section className="section-block" aria-labelledby="services-heading">
          <div className="section-header-row">
            <div>
              <p className="section-label">Offerings</p>
              <h2 className="section-title" id="services-heading">
                Mobile engineering services
              </h2>
            </div>
            <Link className="text-link" to="/contact">
              Book A Call ↗
            </Link>
          </div>

          {loading ? (
            <p className="projects-notice" role="status">
              Loading services…
            </p>
          ) : error || services.length === 0 ? (
            <div className="projects-notice" role={error ? "alert" : undefined}>
              <span className="projects-notice-mark" aria-hidden="true">
                {error ? "!" : "+"}
              </span>
              <h3>
                {error ? "Services are unavailable" : "No services listed yet"}
              </h3>
              <p>
                {error ||
                  "Add a service in the admin dashboard and it will appear here."}
              </p>
            </div>
          ) : (
            <div className="service-grid">
              {services.map((service, index) => (
                <article className="service-card" key={service.id}>
                  <div className="service-card-media">
                    <img
                      src={SERVICE_ICONS[index % SERVICE_ICONS.length]}
                      alt=""
                      width="800"
                      height="560"
                    />
                  </div>
                  <h3 className="service-card-title">{service.title}</h3>
                  <p className="service-card-description">{service.description}</p>
                </article>
              ))}
            </div>
          )}
        </section>

        <section className="cta-band" aria-labelledby="services-cta-heading">
          <h2 className="section-title" id="services-cta-heading">
            Got a vision? Let’s bring it to life.
          </h2>
          <Link className="text-link" to="/contact">
            Get in touch ↗
          </Link>
        </section>
      </div>
    </main>
  );
}

export default Services;
