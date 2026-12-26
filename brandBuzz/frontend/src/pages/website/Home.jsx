import { Grid } from "@mui/material";
import { Link } from "react-router-dom";

import { useCompany } from "../../hooks/useCompany";
import { useProjects } from "../../hooks/useProjects";
import { useTestimonials } from "../../hooks/useTestimonials";

import HeroSection from "../../components/websites/HeroSection.jsx";
import ProjectCard from "../../components/websites/ProjectCard.jsx";
import TestimonialCard from "../../components/websites/TestimonialCard.jsx";
import StatsSection from "../../components/websites/StatsSection.jsx";
import Loader from "../../components/common/Loader";
import ErrorMessage from "../../components/common/ErrorMessage";
import "../../styles/hero.css";

const STEPS = [
    ["Explore", "Browse our projects and shortlist the homes that suit you."],
    ["Visit", "See the site and ask our team your questions."],
    ["Book", "Review the price and documents, then reserve your home."],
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

            <div className="hm-wrap hm-stats">
                <StatsSection />
            </div>

            <section className="hm-wrap hm-about">
                <h2>About our company</h2>
                <p>{company.vision || "Creating spaces for better living."}</p>
                <Link to="/about">Know more about us</Link>
            </section>

            {projects.length > 0 && (
                <section className="hm-band">
                    <div className="hm-wrap">
                        <div className="hm-heading">
                            <h2>Featured projects</h2>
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

            <section className="hm-wrap hm-center">
                <h2>How it works</h2>
                <ol className="hm-steps">
                    {STEPS.map(([title, text]) => (
                        <li key={title}>
                            <h3>{title}</h3>
                            <p>{text}</p>
                        </li>
                    ))}
                </ol>
            </section>

            {testimonials.length > 0 && (
                <section className="hm-wrap hm-center">
                    <h2>What our customers say</h2>
                    <Grid container spacing={3} justifyContent="center">
                        {testimonials.slice(0, 3).map((item) => (
                            <Grid size={{ xs: 12, md: 4 }} key={item._id}>
                                <TestimonialCard testimonial={item} />
                            </Grid>
                        ))}
                    </Grid>
                </section>
            )}

            <section className="hm-wrap">
                <div className="hm-cta">
                    <h2>Ready to find your dream property?</h2>
                    <Link to="/contact">Enquire now</Link>
                </div>
            </section>
        </div>
    );
};

export default Home;