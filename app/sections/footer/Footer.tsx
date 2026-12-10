import Image from "next/image";
import Link from "next/link";
import "./page.css";

const PRODUCT_LINKS = [
  { label: "What Sami does", href: "#what-sami-does" },
  { label: "Old way vs Sami", href: "#old-way-vs-sami" },
  { label: "Cold email", href: "#cold-email" },
  { label: "Packages", href: "#packages" },
];

const COMPANY_LINKS = [
  { label: "FAQ", href: "#faq" },
  { label: "Free sample", href: "#free-sample" },
  { label: "Opt out of outreach", href: "#opt-out" },
];

export default function Footer() {
  return (
    <footer className="footer-section py-5 px-3 px-lg-4">
      <div className="footer-container mx-auto">
        <div className="row gy-5 align-items-start justify-content-between">
          {/* Left Column: Wordmark, Bio & Copyright */}
          <div className="col-12 col-lg-6">
            <Link
              href="/"
              className="d-inline-block text-decoration-none mb-3"
              aria-label="Sami home"
            >
              <Image
                src="/assets/Logo lockup.svg"
                alt="Sami"
                width={204}
                height={73}
                className="footer-logo d-block"
              />
            </Link>

            <p className="footer-tagline fw-normal mb-4 pb-2">
              Managed outbound, run by an AI SDR. Built by BewithTech,
              Chandigarh, India.
            </p>

            <div className="footer-copyright text-uppercase fw-medium">
              © 2026 BEWITHTECH
            </div>
          </div>

          {/* Right Columns: Product & Company Links */}
          <div className="col-12 col-lg-5 offset-lg-1">
            <div className="row g-4">
              <div className="col-6">
                <div className="footer-col-heading text-uppercase fw-medium mb-3">
                  / PRODUCT
                </div>
                <ul className="list-unstyled d-flex flex-column gap-2 mb-0">
                  {PRODUCT_LINKS.map((item) => (
                    <li key={item.label}>
                      <a
                        href={item.href}
                        className="footer-link fw-normal text-decoration-none"
                      >
                        {item.label}
                      </a>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="col-6">
                <div className="footer-col-heading text-uppercase fw-medium mb-3">
                  / COMPANY
                </div>
                <ul className="list-unstyled d-flex flex-column gap-2 mb-0">
                  {COMPANY_LINKS.map((item) => (
                    <li key={item.label}>
                      <a
                        href={item.href}
                        className="footer-link fw-normal text-decoration-none"
                      >
                        {item.label}
                      </a>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}
