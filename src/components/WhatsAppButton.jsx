
function WhatsAppButton() {
  const phoneNumber = "919500701516"; // Replace with Steelbird WhatsApp number

  const message = encodeURIComponent(
    "Hello Steelbird, I would like to enquire about your stainless steel fabrication services."
  );

  return (
    <a
      className="whatsapp-float"
      href={`https://wa.me/${phoneNumber}?text=${message}`}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Contact Steelbird on WhatsApp"
    >
      <span className="whatsapp-icon">W</span>
      <span className="whatsapp-tooltip">Chat with us</span>
    </a>
  );
}

export default WhatsAppButton;
