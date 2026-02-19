import { useState } from "react";
import Head from "next/head";

const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export default function ContactTestPage() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    message: "",
  });
  const [errors, setErrors] = useState({});
  const [successMessage, setSuccessMessage] = useState("");

  const handleChange = (event) => {
    const { name, value } = event.target;
    setFormData((previous) => ({ ...previous, [name]: value }));
  };

  const validate = () => {
    const nextErrors = {};

    if (!formData.name.trim()) {
      nextErrors.name = "Name is required.";
    }

    if (!formData.email.trim()) {
      nextErrors.email = "Email is required.";
    } else if (!emailRegex.test(formData.email)) {
      nextErrors.email = "Please enter a valid email address.";
    }

    return nextErrors;
  };

  const handleSubmit = (event) => {
    event.preventDefault();
    setSuccessMessage("");

    const nextErrors = validate();

    if (Object.keys(nextErrors).length > 0) {
      setErrors(nextErrors);
      return;
    }

    setErrors({});
    setSuccessMessage("Thank you, we received your message.");
    setFormData({ name: "", email: "", message: "" });
  };

  return (
    <>
      <Head>
        <title>Contact Test | Next.js Take-Home</title>
        <meta
          name="description"
          content="Contact form test page built with Next.js including validation and SEO metadata."
        />
      </Head>

      <main
        style={{
          fontFamily: "Arial, sans-serif",
          padding: "2rem",
          maxWidth: "640px",
        }}
      >
        <h1>Contact Test</h1>

        <form onSubmit={handleSubmit} noValidate>
          <div style={{ marginBottom: "1rem" }}>
            <label
              htmlFor="name"
              style={{ display: "block", marginBottom: "0.25rem" }}
            >
              Name (required)
            </label>
            <input
              id="name"
              name="name"
              type="text"
              value={formData.name}
              onChange={handleChange}
              aria-invalid={Boolean(errors.name)}
              aria-describedby={errors.name ? "name-error" : undefined}
              style={{ width: "100%", padding: "0.5rem" }}
            />
            {errors.name ? (
              <p
                id="name-error"
                style={{ color: "#b00020", marginTop: "0.25rem" }}
              >
                {errors.name}
              </p>
            ) : null}
          </div>

          <div style={{ marginBottom: "1rem" }}>
            <label
              htmlFor="email"
              style={{ display: "block", marginBottom: "0.25rem" }}
            >
              Email (required)
            </label>
            <input
              id="email"
              name="email"
              type="email"
              value={formData.email}
              onChange={handleChange}
              aria-invalid={Boolean(errors.email)}
              aria-describedby={errors.email ? "email-error" : undefined}
              style={{ width: "100%", padding: "0.5rem" }}
            />
            {errors.email ? (
              <p
                id="email-error"
                style={{ color: "#b00020", marginTop: "0.25rem" }}
              >
                {errors.email}
              </p>
            ) : null}
          </div>

          <div style={{ marginBottom: "1rem" }}>
            <label
              htmlFor="message"
              style={{ display: "block", marginBottom: "0.25rem" }}
            >
              Message (optional)
            </label>
            <textarea
              id="message"
              name="message"
              rows={5}
              value={formData.message}
              onChange={handleChange}
              style={{ width: "100%", padding: "0.5rem" }}
            />
          </div>

          <button type="submit" style={{ padding: "0.5rem 1rem" }}>
            Submit
          </button>
        </form>

        {successMessage ? (
          <p style={{ color: "#0a7a2f", marginTop: "1rem" }}>
            {successMessage}
          </p>
        ) : null}
      </main>
    </>
  );
}
