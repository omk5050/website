import { useId } from "react";

const fieldIds = {
  fullName: "full-name",
  email: "email-address",
  phone: "phone-number",
  company: "company-name",
  service: "service-interest",
  message: "project-message",
};

const ContactForm = ({
  className = "contact-form",
  formData,
  handleChange,
  handleSubmit,
  isSubmitting,
  submitState,
}) => {
  const formId = useId();

  return (
    <form className={className} onSubmit={handleSubmit} noValidate>
      <div className="form-row">
        <div className="form-group">
          <label htmlFor={`${formId}-${fieldIds.fullName}`}>Full Name</label>
          <input
            id={`${formId}-${fieldIds.fullName}`}
            type="text"
            name="fullName"
            autoComplete="name"
            value={formData.fullName}
            onChange={handleChange}
            placeholder="Harry Potter…"
            required
          />
        </div>

        <div className="form-group">
          <label htmlFor={`${formId}-${fieldIds.email}`}>Email Address</label>
          <input
            id={`${formId}-${fieldIds.email}`}
            type="email"
            name="email"
            autoComplete="email"
            spellCheck={false}
            value={formData.email}
            onChange={handleChange}
            placeholder="harrypotter@email.com…"
            required
          />
        </div>
      </div>

      <div className="form-row">
        <div className="form-group">
          <label htmlFor={`${formId}-${fieldIds.phone}`}>Phone Number</label>
          <input
            id={`${formId}-${fieldIds.phone}`}
            type="tel"
            name="phone"
            autoComplete="tel"
            inputMode="tel"
            value={formData.phone}
            onChange={handleChange}
            placeholder="+91 12345 67890…"
          />
        </div>

        <div className="form-group">
          <label htmlFor={`${formId}-${fieldIds.company}`}>Company</label>
          <input
            id={`${formId}-${fieldIds.company}`}
            type="text"
            name="company"
            autoComplete="organization"
            value={formData.company}
            onChange={handleChange}
            placeholder="Your Company Inc.…"
          />
        </div>
      </div>

      <div className="form-group">
        <label htmlFor={`${formId}-${fieldIds.service}`}>Service</label>
        <select
          id={`${formId}-${fieldIds.service}`}
          name="service"
          autoComplete="off"
          value={formData.service}
          onChange={handleChange}
          required
        >
          <option value="">Select a service you&apos;re interested in</option>
          <option value="Web Development">Web Development</option>
          <option value="Mobile App Development">Mobile App Development</option>
          <option value="UI/UX Design">UI/UX Design</option>
          <option value="Cloud Solutions">Cloud Solutions</option>
        </select>
      </div>

      <div className="form-group">
        <label htmlFor={`${formId}-${fieldIds.message}`}>Message</label>
        <textarea
          id={`${formId}-${fieldIds.message}`}
          name="message"
          value={formData.message}
          onChange={handleChange}
          placeholder="Tell us about your project…"
          required
        />
      </div>

      <button type="submit" className="send-btn" disabled={isSubmitting}>
        {isSubmitting ? "Sending…" : "Send Message"}
      </button>

      <p
        className={`form-status ${submitState.type}`.trim()}
        aria-live="polite"
        role="status"
      >
        {submitState.message}
      </p>
    </form>
  );
};

export default ContactForm;
