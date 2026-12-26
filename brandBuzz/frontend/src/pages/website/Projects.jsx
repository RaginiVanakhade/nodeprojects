import { useState } from "react";
import { Link } from "react-router-dom";
import { Grid, Tabs, Tab } from "@mui/material";

import { useProjects } from "../../hooks/useProjects";

import ProjectCard from "../../components/websites/ProjectCard.jsx";
import Loader from "../../components/common/Loader";
import ErrorMessage from "../../components/common/ErrorMessage";
import "../../styles/project.css";

const STATUSES = ["All", "Ongoing", "Completed", "Upcoming"];

const Projects = () => {
    const { data, isLoading, isError } = useProjects();
    const [status, setStatus] = useState("All");

    if (isLoading) return <Loader />;
    if (isError) return <ErrorMessage message="Unable to load projects." />;

    const projects = data?.projects || [];
    const byStatus = (value) =>
        value === "All" ? projects : projects.filter((item) => item.status === value);
    const filteredProjects = byStatus(status);

    return (
        <div className="projects-page">
            <header className="projects-banner">
                <h1>Our projects</h1>
                <p>Explore our residential and commercial developments.</p>
            </header>

            <div className="projects-filter">
                <Tabs
                    value={status}
                    onChange={(event, value) => setStatus(value)}
                    variant="scrollable"
                    scrollButtons="auto"
                    aria-label="Filter projects by status"
                >
                    {STATUSES.map((value) => (
                        <Tab key={value} value={value} label={`${value} (${byStatus(value).length})`} />
                    ))}
                </Tabs>
            </div>

            <div className="projects-wrap">
                {filteredProjects.length > 0 ? (
                    <Grid container spacing={4}>
                        {filteredProjects.map((project) => (
                            <Grid size={{ xs: 12, sm: 6, md: 4 }} key={project._id}>
                                <ProjectCard project={project} />
                            </Grid>
                        ))}
                    </Grid>
                ) : (
                    <div className="projects-empty">
                        <h2>No projects here yet</h2>
                        <p>Ask us what is coming next.</p>
                        <Link to="/contact">Contact us</Link>
                    </div>
                )}
            </div>
        </div>
    );
};

export default Projects;