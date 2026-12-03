import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { apiRequest } from "../constants/api";
import { useAuth } from "../context/authContextValue";

const INITIAL_FORM = {
  firstname: "",
  lastname: "",
  email: "",
  password: "",
  confirmPassword: "",
};

function SignUp() {
  const { signIn } = useAuth();
  const navigate = useNavigate();

  const [formValues, setFormValues] = useState(INITIAL_FORM);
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

    const trimmed = {
      firstname: formValues.firstname.trim(),
      lastname: formValues.lastname.trim(),
      email: formValues.email.trim(),
      password: formValues.password,
    };

    const hasEmptyField = Object.values(trimmed).some((value) => !value);
    if (hasEmptyField || !formValues.confirmPassword) {
      setError("Please complete every field.");
      return;
    }

    if (formValues.password !== formValues.confirmPassword) {
      setError("Passwords do not match.");
      return;
    }

    if (formValues.password.length < 6) {
      setError("Use a password with at least 6 characters.");
      return;
    }

    setIsSubmitting(true);
    try {
      const payload = await apiRequest("/api/users/signup", {
        method: "POST",
        body: JSON.stringify(trimmed),
      });

      signIn(payload.token, payload.data);
      navigate("/admin", { replace: true });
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
        <h1 className="section-title">Create an account</h1>
        <p className="page-hero-lead">
          Set up an admin account to manage the content on this portfolio.
        </p>
      </header>

      <div className="site-main">
        <section className="auth-layout" aria-labelledby="signup-heading">
          <div className="auth-panel">
            <p className="section-label">Get started</p>
            <h2 className="section-title" id="signup-heading">
              Your admin details
            </h2>

            <form className="auth-form" onSubmit={handleSubmit} noValidate>
              <div className="form-row">
                <label className="form-field" htmlFor="firstname">
                  <span>First name</span>
                  <input
                    id="firstname"
                    name="firstname"
                    type="text"
                    autoComplete="given-name"
                    value={formValues.firstname}
                    onChange={handleChange}
                    required
                  />
                </label>

                <label className="form-field" htmlFor="lastname">
                  <span>Last name</span>
                  <input
                    id="lastname"
                    name="lastname"
                    type="text"
                    autoComplete="family-name"
                    value={formValues.lastname}
                    onChange={handleChange}
                    required
                  />
                </label>
              </div>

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

              <div className="form-row">
                <label className="form-field" htmlFor="password">
                  <span>Password</span>
                  <input
                    id="password"
                    name="password"
                    type="password"
                    autoComplete="new-password"
                    value={formValues.password}
                    onChange={handleChange}
                    required
                  />
                </label>

                <label className="form-field" htmlFor="confirmPassword">
                  <span>Confirm password</span>
                  <input
                    id="confirmPassword"
                    name="confirmPassword"
                    type="password"
                    autoComplete="new-password"
                    value={formValues.confirmPassword}
                    onChange={handleChange}
                    required
                  />
                </label>
              </div>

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
                {isSubmitting ? "Creating account…" : "Create account"}
              </button>
            </form>

            <p className="auth-switch">
              Already have an account? <Link to="/signin">Sign in</Link>
            </p>
          </div>

          <aside className="auth-aside">
            <p className="section-label">Good to know</p>
            <h3>Your password is never stored in plain text.</h3>
            <ul className="auth-points">
              <li>Passwords are hashed with bcrypt in the backend.</li>
              <li>Only you can create, edit, or delete content.</li>
              <li>You can sign out at any time from the header.</li>
            </ul>
          </aside>
        </section>
      </div>
    </main>
  );
}

export default SignUp;
