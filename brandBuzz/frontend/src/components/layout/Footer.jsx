import {
    Box,
    Container,
    Typography,
    Grid
} from "@mui/material";

import { Link } from "react-router-dom";

import { useCompany } from "../../hooks/useCompany";

const Footer = () => {

    const { data } = useCompany();

    const company = data?.company || {};

    return (
        <Box className="website-footer">

            <Container maxWidth="lg">

                <Grid container spacing={4}>

                    <Grid size={{ xs: 12, md: 4 }}>
                        <Typography variant="h5" fontWeight={700}>
                            BRAND BUGZZ
                        </Typography>

                        <Typography mt={2}>
                            {company.description}
                        </Typography>
                    </Grid>

                    <Grid size={{ xs: 12, md: 4 }}>
                        <Typography variant="h6">
                            Quick Links
                        </Typography>

                        <Link to="/">Home</Link>
                        <br />
                        <Link to="/about">About</Link>
                        <br />
                        <Link to="/projects">Projects</Link>
                        <br />
                        <Link to="/contact">Contact</Link>
                    </Grid>

                    <Grid size={{ xs: 12, md: 4 }}>
                        <Typography variant="h6">
                            Contact
                        </Typography>

                        <Typography>{company.phone}</Typography>
                        <Typography>{company.email}</Typography>
                        <Typography>{company.address}</Typography>
                    </Grid>

                </Grid>

                <Typography sx={{ textAlign: "center", mt: 5 }}>
                    © {new Date().getFullYear()} Brand Bugzz.
                    All Rights Reserved.
                </Typography>

            </Container>

        </Box>
    );
};

export default Footer;