import { useState, ChangeEvent, FormEvent } from "react";
import { Award, MapPin, Mail, Phone } from "lucide-react";

interface ContactFormData {
  nom: string;
  email: string;
  sujet: string;
  message: string;
}

// ⚠️ Remplace par tes vraies informations
const ADRESSE = "221 Riverside Lane, Austin, TX 78701";
const EMAIL = "hello@hopewell.org";
const TELEPHONE = "+1(555) 204-8890";

export default function Features() {
  const [formData, setFormData] = useState<ContactFormData>({
    nom: "",
    email: "",
    sujet: "",
    message: "",
  });

  const handleChange = (
    e: ChangeEvent<HTMLInputElement | HTMLTextAreaElement>
  ) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    console.log("Données envoyées :", formData);
    setFormData({ nom: "", email: "", sujet: "", message: "" });
  };

  return (
    <section id="about" className="py-5 my-lg-5">
      <div className="container">
        <header className="text-center mb-5">
          <span className="badge rounded-pill bg-success-subtle text-success-emphasis text-uppercase tracking-wide font-title px-4 py-2 d-inline-flex align-items-center gap-2">
            <Award size={16} /> GET IN TOUCH
          </span>
          <h2 className="display-5 fw-bolder tracking-tight mt-3">
            We'd love to hear from you
          </h2>
        </header>

        <div className="row g-5">
          {/* ===== COLONNE GAUCHE : infos + carte ===== */}
          <div className="col-lg-6">
            <div className="d-flex flex-column gap-4">
              {/* Our Office */}
              <div className="d-flex align-items-start gap-3">
                <div className="bg-success-subtle text-success-emphasis rounded-circle p-3 d-flex">
                  <MapPin size={22} />
                </div>
                <div>
                  <h5 className="fw-bold mb-1">Our Office</h5>
                  <p className="text-muted mb-0">{ADRESSE}</p>
                </div>
              </div>

              {/* Email Us */}
              <div className="d-flex align-items-start gap-3">
                <div className="bg-success-subtle text-success-emphasis rounded-circle p-3 d-flex">
                  <Mail size={22} />
                </div>
                <div>
                  <h5 className="fw-bold mb-1">Email Us</h5>
                  <a
                    href={`mailto:${EMAIL}`}
                    className="text-muted text-decoration-none"
                  >
                    {EMAIL}
                  </a>
                </div>
              </div>

              {/* Call Us */}
              <div className="d-flex align-items-start gap-3">
                <div className="bg-success-subtle text-success-emphasis rounded-circle p-3 d-flex">
                  <Phone size={22} />
                </div>
                <div>
                  <h5 className="fw-bold mb-1">Call Us</h5>
                  <a
                    href={`tel:${TELEPHONE.replace(/\s/g, "")}`}
                    className="text-muted text-decoration-none"
                  >
                    {TELEPHONE}
                  </a>
                </div>
              </div>

              {/* Carte interactive */}
              <div className="ratio ratio-16x9 rounded-4 overflow-hidden shadow-sm">
                <iframe
                  title="Localisation de notre bureau"
                  src={`https://www.google.com/maps?q=${encodeURIComponent(
                    ADRESSE
                  )}&output=embed`}
                  style={{ border: 0 }}
                  allowFullScreen
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                ></iframe>
              </div>
            </div>
          </div>

          {/* ===== COLONNE DROITE : formulaire ===== */}
          <div className="col-lg-6">
            <form onSubmit={handleSubmit} className="card shadow-sm border-0 p-4">
              <div className="mb-3">
                <label htmlFor="nom" className="form-label">Full Name</label>
                <input
                  type="text"
                  className="form-control"
                  id="nom"
                  name="nom"
                  value={formData.nom}
                  onChange={handleChange}
                  required
                />
              </div>

              <div className="mb-3">
                <label htmlFor="email" className="form-label">Email Adress</label>
                <input
                  type="email"
                  className="form-control"
                  id="email"
                  name="email"
                  placeholder="Jane@example.com"
                  value={formData.email}
                  onChange={handleChange}
                  required
                />
              </div>

              <div className="mb-3">
                <label htmlFor="sujet" className="form-label">Subject</label>
                <input
                  type="text"
                  className="form-control"
                  id="sujet"
                  name="sujet"
                  placeholder="How can we help ?"
                  value={formData.sujet}
                  onChange={handleChange}
                />
              </div>

              <div className="mb-3">
                <label htmlFor="message" className="form-label">Message</label>
                <textarea
                  className="form-control"
                  id="message"
                  name="message"
                  placeholder="Tell us more..."
                  rows={4}
                  value={formData.message}
                  onChange={handleChange}
                  required
                ></textarea>
              </div>

              <button type="submit" className="btn btn-success w-100">
                Envoyer
              </button>
            </form>
          </div>
        </div>
      </div>
    </section>
  );
}