import { Grid } from "@mui/material";
import { Link } from "react-router-dom";

import { useCompany } from "../../hooks/useCompany";
import { useProjects } from "../../hooks/useProjects";
import { useTestimonials } from "../../hooks/useTestimonials";

import HeroSection from "../../components/websites/HeroSection.jsx";
import ProjectCard from "../../components/websites/ProjectCard.jsx";
import TestimonialCard from "../../components/websites/TestimonialCard.jsx";
import Loader from "../../components/common/Loader";
import ErrorMessage from "../../components/common/ErrorMessage";
import "../../styles/home.css";
import AboutSection from "../../components/websites/Abouthome.jsx";

const VALUE_POINTS = [
    {
        title: "Spaces made for living",
        text: "Explore homes designed to feel comfortable, practical, and easy to make your own.",
    },
    {
        title: "Clear project details",
        text: "Compare locations, features, and pricing so you can make your next move with confidence.",
    },
    {
        title: "Guidance at every step",
        text: "Our team is here to help with questions, site visits, and the details that come next.",
    },
];

const STEPS = [
    ["Find your fit", "Explore our projects and choose the homes that match your plans."],
    ["See it in person", "Arrange a visit, explore the location, and get your questions answered."],
    ["Move forward", "Review the details with our team and decide on your next step."],
];

const Home = () => {
    const companyQuery = useCompany();
    const projectQuery = useProjects();
    const testimonialQuery = useTestimonials();
    const queries = [companyQuery, projectQuery, testimonialQuery];

    if (queries.some((query) => query.isLoading)) return <Loader />;
    if (queries.some((query) => query.isError)) {
        return <ErrorMessage message="Unable to load homepage data." />;
    }

    const company = companyQuery.data?.company || {};
    const projects = projectQuery.data?.projects || [];
    const testimonials = testimonialQuery.data?.testimonials || [];

    return (
        <div className="home-page">
            <HeroSection company={company} />

            <section className="hm-values" aria-label="Why choose us">
                <div className="hm-wrap hm-values-grid">
                    {VALUE_POINTS.map((point, index) => (
                        <article className="hm-value-card" key={point.title}>
                            <span className="hm-value-number">0{index + 1}</span>
                            <div>
                                <h2>{point.title}</h2>
                                <p>{point.text}</p>
                            </div>
                        </article>
                    ))}
                </div>
            </section>

            <AboutSection company={company} />

            {projects.length > 0 && (
                <section className="hm-band">
                    <div className="hm-wrap">
                        <div className="hm-heading">
                            <div>
                                <p className="hm-eyebrow">FIND YOUR PLACE</p>
                                <h2>Featured projects</h2>
                            </div>
                            <Link to="/projects">View all projects</Link>
                        </div>
                        <Grid container spacing={3}>
                            {projects.slice(0, 3).map((project) => (
                                <Grid size={{ xs: 12, sm: 6, md: 4 }} key={project._id}>
                                    <ProjectCard project={project} />
                                </Grid>
                            ))}
                        </Grid>
                    </div>
                </section>
            )}

            <section className="hm-journey">
                <div className="hm-wrap">
                    <div className="hm-section-heading">
                        <p className="hm-eyebrow">A SIMPLE WAY FORWARD</p>
                        <h2>From first look to your next chapter</h2>
                        <p>We make it easier to explore your options and take the next step at your pace.</p>
                    </div>
                    <ol className="hm-steps">
                        {STEPS.map(([title, text], index) => (
                            <li key={title}>
                                <span className="hm-step-number">0{index + 1}</span>
                                <h3>{title}</h3>
                                <p>{text}</p>
                            </li>
                        ))}
                    </ol>
                </div>
            </section>

            {testimonials.length > 0 && (
                <section className="hm-testimonials">
                    <div className="hm-wrap">
                        <div className="hm-section-heading">
                            <p className="hm-eyebrow">REAL EXPERIENCES</p>
                            <h2>Good homes. Good people.</h2>
                            <p>Hear from people who have taken the next step with us.</p>
                        </div>
                        <Grid container spacing={3} justifyContent="center">
                            {testimonials.slice(0, 3).map((item) => (
                                <Grid size={{ xs: 12, md: 4 }} key={item._id}>
                                    <TestimonialCard testimonial={item} />
                                </Grid>
                            ))}
                        </Grid>
                    </div>
                </section>
            )}

            <section className="hm-cta-wrap">
                <div className="hm-wrap">
                    <div className="hm-cta">
                        <div>
                            <p className="hm-eyebrow">YOUR NEXT CHAPTER STARTS HERE</p>
                            <h2>Let’s find a place that feels like yours.</h2>
                            <p>Tell us what you’re looking for. We’ll help you explore the possibilities.</p>
                        </div>
                        <Link to="/contact">Talk to our team <span aria-hidden="true">→</span></Link>
                    </div>
                </div>
            </section>
        </div>
    );
};

export default Home;