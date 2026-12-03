import { useState } from "react";
import { Link, useLocation, useNavigate } from "react-router-dom";
import { apiRequest } from "../constants/api";
import { useAuth } from "../context/authContextValue";

function SignIn() {
  const { signIn } = useAuth();
  const navigate = useNavigate();
  const location = useLocation();
  const redirectTo = location.state?.from || "/admin";

  const [formValues, setFormValues] = useState({ email: "", password: "" });
  const [error, setError] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);

  function handleChange(event) {
    const { name, value } = event.target;
    setFormValues((previous) => ({ ...previous, [name]: value }));
    if (error) setError("");
  }

  async function handleSubmit(event) {
    event.preventDefault();
    setError("");
    setIsSubmitting(true);

    try {
      const payload = await apiRequest("/api/users/signin", {
        method: "POST",
        body: JSON.stringify({
          email: formValues.email.trim(),
          password: formValues.password,
        }),
      });

      signIn(payload.token, payload.data);
      navigate(redirectTo, { replace: true });
    } catch (requestError) {
      setError(requestError.message);
    } finally {
      setIsSubmitting(false);
    }
  }

  return (
    <main>
      <header className="page-hero">
        <p className="section-label">Admin access</p>
        <h1 className="section-title">Sign in</h1>
        <p className="page-hero-lead">
          Sign in to manage projects, services, references, and users.
        </p>
      </header>

      <div className="site-main">
        <section className="auth-layout" aria-labelledby="signin-heading">
          <div className="auth-panel">
            <p className="section-label">Welcome back</p>
            <h2 className="section-title" id="signin-heading">
              Continue to your dashboard
            </h2>

            <form className="auth-form" onSubmit={handleSubmit} noValidate>
              <label className="form-field" htmlFor="email">
                <span>Email address</span>
                <input
                  id="email"
                  name="email"
                  type="email"
                  autoComplete="email"
                  value={formValues.email}
                  onChange={handleChange}
                  required
                />
              </label>

              <label className="form-field" htmlFor="password">
                <span>Password</span>
                <input
                  id="password"
                  name="password"
                  type="password"
                  autoComplete="current-password"
                  value={formValues.password}
                  onChange={handleChange}
                  required
                />
              </label>

              {error ? (
                <p className="form-error" role="alert">
                  {error}
                </p>
              ) : null}

              <button
                className="btn btn-primary"
                type="submit"
                disabled={isSubmitting}
              >
                {isSubmitting ? "Signing in…" : "Sign in"}
              </button>
            </form>

            <p className="auth-switch">
              Need an account?{" "}
              <Link to="/signup">Create one</Link>
            </p>
          </div>

          <aside className="auth-aside">
            <p className="section-label">Secure access</p>
            <h3>Only signed-in admins can edit content.</h3>
            <ul className="auth-points">
              <li>Passwords are hashed before they are stored.</li>
              <li>Your session uses a signed token.</li>
              <li>Public visitors can read, not change, your portfolio.</li>
            </ul>
          </aside>
        </section>
      </div>
    </main>
  );
}

export default SignIn;
