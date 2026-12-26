import { AppBar, Toolbar, Typography, Button, Box, Slide, useScrollTrigger } from "@mui/material";
import { Link, useLocation } from "react-router-dom";

const Navbar = () => {
    const { pathname } = useLocation();
    const isHome = pathname === "/";

    // true once the page is scrolled more than 80px
    const scrolled = useScrollTrigger({ disableHysteresis: true, threshold: 80 });

    return (
        // Home: hidden at the top, slides down on scroll. Other pages: always visible.
        <Slide appear={false} direction="down" in={!isHome || scrolled}>
            <AppBar position={isHome ? "fixed" : "sticky"} color="inherit" elevation={1}>
                <Toolbar className="navbar-container">
                    <Typography variant="h5" fontWeight={800} color="primary">
                        BRAND BUGZZ
                    </Typography>

                    <Box className="navbar-links">
                        <Button component={Link} to="/">Home</Button>
                        <Button component={Link} to="/about">About</Button>
                        <Button component={Link} to="/projects">Projects</Button>
                        <Button component={Link} to="/contact">Contact</Button>
                    </Box>
                </Toolbar>
            </AppBar>
        </Slide>
    );
};

export default Navbar;