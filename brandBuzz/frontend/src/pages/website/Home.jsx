
import {
    Container,
    Grid,
    Typography,
    Button
} from "@mui/material";

import { Link } from "react-router-dom";

import { useCompany } from "../../hooks/useCompany";
import { useProjects } from "../../hooks/useProjects";
import { useTestimonials } from "../../hooks/useTestimonials";

import HeroSection from "../../components/websites/HeroSection.jsx";
import ProjectCard from "../../components/websites/ProjectCard.jsx";
import TestimonialCard from "../../components/websites/TestimonialCard.jsx";
import StatsSection from "../../components/websites/StatsSection.jsx";
import SectionTitle from "../../components/websites/SectionTitle.jsx";

import Loader from "../../components/common/Loader";
import ErrorMessage from "../../components/common/ErrorMessage";

const Home = () => {

    const companyQuery = useCompany();
    const projectQuery = useProjects();
    const testimonialQuery = useTestimonials();

    if (
        companyQuery.isLoading ||
        projectQuery.isLoading ||
        testimonialQuery.isLoading
    ) {
        return <Loader />;
    }

    if (
        companyQuery.isError ||
        projectQuery.isError ||
        testimonialQuery.isError
    ) {
        return <ErrorMessage message="Unable to load homepage data." />;
    }

    const company = companyQuery.data?.company || {};
    const projects = projectQuery.data?.projects || [];
    const testimonials = testimonialQuery.data?.testimonials || [];

    return (
        <>
            <HeroSection company={company} />

            <Container maxWidth="lg">

                {/* Company Introduction */}

                <section className="home-section">

                    <SectionTitle
                        title="About Our Company"
                        subtitle="Creating spaces for better living."
                    />

                    <Typography
                        sx={{
                            textAlign: "center",
                            maxWidth: "800px",
                            mx: "auto"
                        }}
                    >
                        {company.description}
                    </Typography>

                    <Button component={Link} to="/about">
                        Know More
                    </Button>

                </section>

                {/* Statistics */}

                <StatsSection />

                {/* Featured Projects */}

                <section className="home-section">

                    <SectionTitle
                        title="Our Featured Projects"
                        subtitle="Discover our latest developments."
                    />

                    <Grid container spacing={3}>

                        {projects.slice(0, 3).map((project) => (
                            <Grid size={{ xs: 12, md: 4 }} key={project._id}>
                                <ProjectCard project={project} />
                            </Grid>
                        ))}

                    </Grid>

                    <Button
                        component={Link}
                        to="/projects"
                        variant="contained"
                        sx={{ mt: 4 }}
                    >
                        View All Projects
                    </Button>

                </section>

                {/* Testimonials */}

                <section className="home-section">

                    <SectionTitle
                        title="What Our Customers Say"
                        subtitle="Our customer experiences matter."
                    />

                    <Grid container spacing={3}>

                        {testimonials.slice(0, 3).map((item) => (
                            <Grid size={{ xs: 12, md: 4 }} key={item._id}>
                                <TestimonialCard testimonial={item} />
                            </Grid>
                        ))}

                    </Grid>

                </section>

                {/* Contact CTA */}

                <section className="home-cta">

                    <Typography variant="h3">
                        Ready To Find Your Dream Property?
                    </Typography>

                    <Button
                        component={Link}
                        to="/contact"
                        variant="contained"
                    >
                        Enquire Now
                    </Button>

                </section>

            </Container>
        </>
    );
};

export default Home;
