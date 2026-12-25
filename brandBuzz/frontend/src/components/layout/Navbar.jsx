import {
    AppBar,
    Toolbar,
    Typography,
    Button,
    Box
} from "@mui/material";

import { Link } from "react-router-dom";

const Navbar = () => {

    return (
        <AppBar position="sticky" color="inherit" elevation={1}>
            <Toolbar className="navbar-container">

                <Typography
                    variant="h5"
                    fontWeight={800}
                    color="primary"
                >
                    BRAND BUGZZ
                </Typography>

                <Box className="navbar-links">

                    <Button component={Link} to="/">
                        Home
                    </Button>

                    <Button component={Link} to="/about">
                        About
                    </Button>

                    <Button component={Link} to="/projects">
                        Projects
                    </Button>

                    <Button component={Link} to="/contact">
                        Contact
                    </Button>

                </Box>

            </Toolbar>
        </AppBar>
    );
};

export default Navbar;