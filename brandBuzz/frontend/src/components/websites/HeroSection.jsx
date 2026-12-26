import { Box, Container, Typography, Button } from "@mui/material";
import { Link } from "react-router-dom";
import "../../styles/nav.css";
import heroSectionImage from "../../assets/herosection.avif";

const HERO_IMAGE = heroSectionImage;

// Sample values: replace with your real project details
const SAMPLE_HIGHLIGHTS = [
    { value: "2 & 3 BHK", label: "Apartments" },
    { value: "20+", label: "Amenities" },
    { value: "2028", label: "Possession" },
];

const HeroSection = ({ company }) => {
    const highlights = company?.highlights || SAMPLE_HIGHLIGHTS;

    return (
        <Box className="hero-banner" style={{ "--hero-image": `url("${HERO_IMAGE}")` }}>
            <Container maxWidth="lg">
                <Typography variant="h1" className="hero-title">
                    {company?.companyName || "BrandBuzz Developers"}
                </Typography>

                <Typography className="hero-subtitle">
                    {company?.description || "Homes designed around the way you live"}
                </Typography>

                <Box className="hero-highlights">
                    {highlights.map((item) => (
                        <div key={item.label}>
                            <strong>{item.value}</strong>
                            <span>{item.label}</span>
                        </div>
                    ))}
                </Box>

                <Button component={Link} to="/contact" variant="contained" className="hero-cta">
                    Enquire now
                </Button>
                <Button component={Link} to="/projects" className="hero-link">
                    Explore projects
                </Button>
            </Container>
        </Box>
    );
};

export default HeroSection;