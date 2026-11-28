
import { useState } from "react";

function Contact() {
  const [form, setForm] = useState({
    name: "",
    phone: "",
    service: "",
    message: ""
  });

  const handleChange = (e) => {
    setForm({
      ...form,
      [e.target.name]: e.target.value
    });
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    const companyWhatsApp = "919500701516";

    const message = `
Hello Steelbird,

Name: ${form.name}
Phone: ${form.phone}
Service: ${form.service}
Project Details: ${form.message}
    `;

    const url = `https://wa.me/${companyWhatsApp}?text=${encodeURIComponent(message)}`;

    window.open(url, "_blank");
  };

  return (
    <section className="contact-section" id="contact">
      <div className="section-container">

        <div className="section-heading">
          <span className="section-label">GET IN TOUCH</span>
          <h2>
            Let's Discuss Your <span>Project</span>
          </h2>
          <p>
            Have a stainless steel fabrication requirement?
            Send us your enquiry.
          </p>
        </div>

        <div className="contact-grid">

          <div className="contact-details">
            <h3>Contact Steelbird</h3>

            <p>
              Connect with us to discuss your stainless
              steel fabrication requirements.
            </p>

            <div className="contact-item">
              <span>⌖</span>
              <div>
                <strong>Location</strong>
                <p>Tirupur, Tamil Nadu, India</p>
              </div>
            </div>

            <div className="contact-item">
              <span>☎</span>
              <div>
                <strong>Phone / WhatsApp</strong>
                <p>Contact number to be updated</p>
              </div>
            </div>

            <div className="contact-item">
              <span>✉</span>
              <div>
                <strong>Email</strong>
                <p>Email address to be updated</p>
              </div>
            </div>

          </div>

          <form className="contact-form" onSubmit={handleSubmit}>
            <h3>Request a Quote</h3>

            <label>Your Name</label>
            <input
              type="text"
              name="name"
              placeholder="Enter your name"
              value={form.name}
              onChange={handleChange}
              required
            />

            <label>Phone Number</label>
            <input
              type="tel"
              name="phone"
              placeholder="Enter your phone number"
              value={form.phone}
              onChange={handleChange}
              pattern="[0-9]{10}"
              title="Enter a 10-digit mobile number"
              required
            />

            <label>Service Required</label>
            <select
              name="service"
              value={form.service}
              onChange={handleChange}
              required
            >
              <option value="">Select a service</option>
              <option value="SS Fabrication">SS Fabrication</option>
              <option value="Custom Metal Work">Custom Metal Work</option>
              <option value="Welding">Welding</option>
              <option value="Other">Other</option>
            </select>

            <label>Project Details</label>
            <textarea
              name="message"
              placeholder="Tell us about your requirement"
              value={form.message}
              onChange={handleChange}
              required
            />

            <button type="submit">
              Send Enquiry via WhatsApp ↗
            </button>
          </form>

        </div>
      </div>
    </section>
  );
}

export default Contact;
