import {
    Box,
    Container,
    Typography,
    Button
} from "@mui/material";

import { Link } from "react-router-dom";

const HeroSection = ({ company }) => {

    return (
        <Box className="hero-section">

            <Container maxWidth="lg">

                <Typography className="hero-label">
                    BUILDING YOUR FUTURE
                </Typography>

                <Typography
                    variant="h1"
                    className="hero-heading"
                >
                    {company?.companyName || "BrandBuzz Developers"}
                </Typography>

                <Typography className="hero-description">
                    {company?.description}
                </Typography>

                <Button
                    component={Link}
                    to="/projects"
                    variant="contained"
                    size="large"
                >
                    Explore Projects
                </Button>

                <Button
                    component={Link}
                    to="/contact"
                    variant="outlined"
                    size="large"
                    sx={{ ml: 2 }}
                >
                    Contact Us
                </Button>

            </Container>

        </Box>
    );
};

export default HeroSection;