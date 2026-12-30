import { AppBar, Toolbar, Typography, Button, Box, Slide, useScrollTrigger } from "@mui/material";
import { Link, useLocation } from "react-router-dom";
import "../../styles/navbar.css";

const Navbar = () => {
    const { pathname } = useLocation();
    const isHome = pathname === "/";
    const isActive = (path) =>
        path === "/" ? pathname === "/" : pathname === path || pathname.startsWith(`${path}/`);

    // true once the page is scrolled more than 80px
    const scrolled = useScrollTrigger({ disableHysteresis: true, threshold: 80 });
    const links = [
        { label: "Home", path: "/" },
        { label: "About", path: "/about" },
        { label: "Projects", path: "/projects" },
        { label: "Contact", path: "/contact" },
    ];

    return (
        // Home: hidden at the top, slides down on scroll. Other pages: always visible.
        <Slide appear={false} direction="down" in={!isHome || scrolled}>
            <AppBar
                position={isHome ? "fixed" : "sticky"}
                color="inherit"
                elevation={0}
                className={`site-navbar${isHome ? " site-navbar-home" : ""}`}
            >
                <Toolbar className="navbar-container">
                    <Typography
                        component={Link}
                        to="/"
                        variant="h5"
                        className="navbar-brand"
                        aria-label="Brand Bugzz home"
                    >
                        <span className="navbar-brand-mark" aria-hidden="true">BB</span>
                        <span className="navbar-brand-name">BRAND <strong>BUGZZ</strong></span>
                    </Typography>

                    <Box component="nav" className="navbar-links" aria-label="Main navigation">
                        {links.map(({ label, path }) => (
                            <Button
                                key={path}
                                component={Link}
                                to={path}
                                className={isActive(path) ? "is-active" : ""}
                                aria-current={isActive(path) ? "page" : undefined}
                            >
                                {label}
                            </Button>
                        ))}
                    </Box>
                </Toolbar>
            </AppBar>
        </Slide>
    );
};

export default Navbar;