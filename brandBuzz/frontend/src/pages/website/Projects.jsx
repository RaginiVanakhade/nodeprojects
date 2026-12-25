import { useState } from "react";

import {
    Container,
    Grid,
    Typography,
    Tabs,
    Tab,
    Box
} from "@mui/material";

import { useProjects } from "../../hooks/useProjects";

import ProjectCard from "../../components/websites/ProjectCard.jsx";
import Loader from "../../components/common/Loader";
import ErrorMessage from "../../components/common/ErrorMessage";

const Projects = () => {

    const { data, isLoading, isError } = useProjects();

    const [status, setStatus] = useState("All");

    if (isLoading) return <Loader />;

    if (isError) {
        return <ErrorMessage message="Unable to load projects." />;
    }

    const projects = data?.projects || [];

    const filteredProjects = status === "All"
        ? projects
        : projects.filter(item => item.status === status);

    return (
        <Container maxWidth="lg" className="home-section">

            <Typography variant="h3" fontWeight={700}>
                Our Projects
            </Typography>

            <Typography color="text.secondary" mt={2}>
                Explore our residential and commercial developments.
            </Typography>

            <Box mt={4} mb={4}>
                <Tabs
                    value={status}
                    onChange={(event, value) => setStatus(value)}
                    variant="scrollable"
                    scrollButtons="auto"
                >
                    <Tab label="All" value="All" />
                    <Tab label="Ongoing" value="Ongoing" />
                    <Tab label="Completed" value="Completed" />
                    <Tab label="Upcoming" value="Upcoming" />
                </Tabs>
            </Box>

            <Grid container spacing={3}>

                {filteredProjects.length > 0 ? (

                    filteredProjects.map(project => (
                        <Grid size={{ xs: 12, sm: 6, md: 4 }} key={project._id}>
                            <ProjectCard project={project} />
                        </Grid>
                    ))

                ) : (

                    <Grid size={12}>
                        <Typography sx={{ textAlign: "center" }}>
                            No projects found.
                        </Typography>
                    </Grid>

                )}

            </Grid>

        </Container>
    );
};

export default Projects;