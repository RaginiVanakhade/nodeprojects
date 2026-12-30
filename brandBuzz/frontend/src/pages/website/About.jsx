import { Link } from "react-router-dom";

import { useCompany } from "../../hooks/useCompany";
import { useMilestones } from "../../hooks/useMilestones";
import { useTeam } from "../../hooks/useTeam";

import Loader from "../../components/common/Loader";
import ErrorMessage from "../../components/common/ErrorMessage";
import { getImageUrl } from "../../utils/imageUrl";
import "../../styles/about.css";
import aboutBannerImage from "../../assets/aboutbanner.avif";
import aboutCallToActionImage from "../../assets/aboutcat.avif";
import aboutCommercialImage from "../../assets/aboutcommersial.avif";
import aboutMissionImage from "../../assets/aboutmission.avif";
import aboutPlotsImage from "../../assets/aboutplot.avif";
import aboutResidentialImage from "../../assets/aboutresidental.avif";
// import aboutVisionImage from "../../assets/aboutvision.avif";

const IMAGES = {
    banner: aboutBannerImage,
    // vision: aboutVisionImage,
    mission: aboutMissionImage,
    residential: aboutResidentialImage,
    commercial: aboutCommercialImage,
    plots: aboutPlotsImage,
    cta: aboutCallToActionImage,
};

const bg = (url) => ({ "--img": `url("${url}")` });

// Sample content: keep only what your company really offers
const SERVICES = [
    ["Residential apartments", "Well-planned homes with practical layouts, ventilation and natural light.", IMAGES.residential],
    ["Commercial spaces", "Shops and offices designed for visibility, access and daily business use.", IMAGES.commercial],
    ["Plotted developments", "Marked plots with planned roads and basic infrastructure for your own design.", IMAGES.plots],
];

const REASONS = [
    ["Clear paperwork", "Project approvals, price details and agreements explained before you book."],
    ["Quality construction", "Materials and workmanship checked at each stage of the build."],
    ["Well-connected locations", "Sites chosen with schools, hospitals, transport and workplaces in mind."],
    ["Support after booking", "Regular progress updates and help through to handover."],
];

const STEPS = [
    ["Enquire", "Tell us your budget, preferred location and home size."],
    ["Visit the site", "See the location, sample layout and construction progress."],
    ["Check documents", "Review approvals, the price sheet and the draft agreement."],
    ["Book your home", "Pay the booking amount and choose a payment schedule."],
    ["Get your keys", "Inspect your home, complete registration and move in."],
];

const About = () => {
    const companyQuery = useCompany();
    const milestoneQuery = useMilestones();
    const teamQuery = useTeam();

    if (companyQuery.isLoading || milestoneQuery.isLoading || teamQuery.isLoading) {
        return <Loader />;
    }

    if (companyQuery.isError || milestoneQuery.isError || teamQuery.isError) {
        return <ErrorMessage message="Unable to load About Us." />;
    }

    const company = companyQuery.data?.company || {};
    const milestones = milestoneQuery.data?.milestones || [];
    const team = teamQuery.data?.teamMembers || [];

    return (
        <div className="about-page">
            <header className="ab-banner" style={bg(IMAGES.banner)}>
                <div className="ab-banner-inner">
                    <p className="ab-eyebrow">ABOUT {company.companyName || "OUR COMPANY"}</p>
                    <h1>Places people are proud to call home</h1>
                    <p>Thoughtful spaces, clear guidance, and a better way to find your next home.</p>
                    <Link to="/projects" className="ab-banner-link">Explore our projects <span aria-hidden="true">→</span></Link>
                </div>
            </header>

            <section className="ab-intro">
                <p className="ab-eyebrow">OUR STORY</p>
                <h2>{company.companyName || "A thoughtful approach to better living"}</h2>
                <p>{company.description || "We bring care and clarity to every stage of finding a place to call home."}</p>
            </section>

            {[
                ["Our vision", company.vision || "To create welcoming places where people can build a life that feels like their own.", IMAGES.banner],
                ["Our mission", company.mission || "To make every step clearer, from exploring a project to settling into a new home.", IMAGES.mission],
            ].map(([title, text, image], index) => (
                <section key={title} className={`ab-wrap ab-row${index === 1 ? " ab-row-reverse" : ""}`}>
                    <img src={image} alt={title} loading="lazy" />
                    <div className="ab-row-copy">
                        <p className="ab-eyebrow">WHAT GUIDES US</p>
                        <h2>{title}</h2>
                        <p>{text}</p>
                    </div>
                </section>
            ))}

            <section className="ab-wrap ab-section">
                <div className="ab-section-heading">
                    <p className="ab-eyebrow">PLACES FOR EVERY CHAPTER</p>
                    <h2>What we build</h2>
                    <p>Explore spaces made for living, working, and creating something of your own.</p>
                </div>
                <div className="ab-services">
                    {SERVICES.map(([title, text, image]) => (
                        <article key={title} style={bg(image)}>
                            <span className="ab-service-mark" aria-hidden="true">✦</span>
                            <h3>{title}</h3>
                            <p>{text}</p>
                        </article>
                    ))}
                </div>
            </section>

            <section className="ab-band">
                <div className="ab-wrap">
                    <div className="ab-section-heading">
                        <p className="ab-eyebrow">A BETTER EXPERIENCE</p>
                        <h2>Confidence in every detail</h2>
                    </div>
                    <div className="ab-reasons">
                        {REASONS.map(([title, text]) => (
                            <article key={title}>
                                <h3>{title}</h3>
                                <p>{text}</p>
                            </article>
                        ))}
                    </div>
                </div>
            </section>

            <section className="ab-wrap ab-section">
                <div className="ab-section-heading">
                    <p className="ab-eyebrow">HERE WHEN YOU NEED US</p>
                    <h2>Your home buying journey</h2>
                    <p>Our team will help you understand each step and the choices ahead.</p>
                </div>
                <ol className="ab-steps">
                    {STEPS.map(([title, text]) => (
                        <li key={title}>
                            <h3>{title}</h3>
                            <p>{text}</p>
                        </li>
                    ))}
                </ol>
            </section>

            {milestones.length > 0 && (
                <section className="ab-wrap ab-section">
                    <div className="ab-section-heading">
                        <p className="ab-eyebrow">OUR JOURNEY SO FAR</p>
                        <h2>Milestones that matter</h2>
                    </div>
                    <div className="ab-milestones">
                        {milestones.map((item) => (
                            <article key={item._id}>
                                <span>{item.year}</span>
                                <h3>{item.title}</h3>
                                <p>{item.description}</p>
                            </article>
                        ))}
                    </div>
                </section>
            )}

            {team.length > 0 && (
                <section className="ab-wrap ab-section">
                    <div className="ab-section-heading">
                        <p className="ab-eyebrow">THE PEOPLE BEHIND THE WORK</p>
                        <h2>Meet our team</h2>
                    </div>
                    <div className="ab-team">
                        {team.map((member) => (
                            <article key={member._id}>
                                <img src={getImageUrl(member.image)} alt={member.name} />
                                <h3>{member.name}</h3>
                                <strong>{member.designation}</strong>
                                <p>{member.description}</p>
                            </article>
                        ))}
                    </div>
                </section>
            )}

            <section className="ab-cta" style={bg(IMAGES.cta)}>
                <div className="ab-cta-content">
                    <p className="ab-eyebrow">LET’S TAKE THE NEXT STEP</p>
                    <h2>Come see what feels possible.</h2>
                    <p>Talk with our team or visit one of our projects to find the right fit for you.</p>
                    <Link to="/contact">Book a site visit <span aria-hidden="true">→</span></Link>
                </div>
            </section>
        </div>
    );
};

export default About;