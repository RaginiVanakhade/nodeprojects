import { Link } from "react-router-dom";
import { useCompany } from "../../hooks/useCompany";
import "../../styles/footer.css";

const Footer = () => {
    const { data } = useCompany();
    const company = data?.company || {};

    return (
        <footer className="site-footer">
            <div className="site-footer-inner">
                <div className="site-footer-top">
                    <div>
                        <strong className="site-footer-brand">BRAND BUGZZ</strong>
                        <p>{company.description}</p>
                    </div>

                    <nav aria-label="Footer">
                        <Link to="/">Home</Link>
                        <Link to="/about">About</Link>
                        <Link to="/projects">Projects</Link>
                        <Link to="/contact">Contact</Link>
                    </nav>

                    <Link to="/contact" className="site-footer-cta">
                        Book a site visit
                    </Link>
                </div>

                <address>
                    {company.phone && <a href={`tel:${company.phone}`}>{company.phone}</a>}
                    {company.email && <a href={`mailto:${company.email}`}>{company.email}</a>}
                    {company.address && <span>{company.address}</span>}
                </address>

                <small>© {new Date().getFullYear()} Brand Bugzz. All rights reserved.</small>
            </div>
        </footer>
    );
};

export default Footer;