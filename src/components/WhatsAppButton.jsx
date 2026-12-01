
import whatsappIcon from "../assets/images/apple.png";

function WhatsAppButton() {
  const phoneNumber = "919500701516";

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
      <img
        src={whatsappIcon}
        className="whatsapp-image"
        alt="WhatsApp"
        style={{width:"80%"}}
      />

      <span className="whatsapp-tooltip">
        Chat with us
      </span>
    </a>
  );
}

export default WhatsAppButton;
