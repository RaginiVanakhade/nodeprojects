import {
    Box,
    Card,
    CardMedia,
    CardContent,
    Typography,
    Button,
    Chip
} from "@mui/material";

import { Link } from "react-router-dom";

import { getImageUrl } from "../../utils/imageUrl";

const getStatusClass = (status) =>
    `project-status-${String(status || "").toLowerCase()}`;

const ProjectCard = ({ project }) => {
    const price = project.price
        ? String(project.price).replace(/[₹$€£¥]/g, "").trim()
        : "";

    return (
        <Card className="project-card">

            <Box className="project-card-media">
                <CardMedia
                    component="img"
                    image={getImageUrl(project.images?.[0]?.url)}
                    alt={project.title}
                />
                <Chip
                    className={`project-status-chip ${getStatusClass(project.status)}`}
                    label={project.status}
                    size="small"
                />
            </Box>

            <CardContent>
                <Typography className="project-card-title" variant="h6" fontWeight={700}>
                    {project.title}
                </Typography>

                <Typography className="project-card-location" color="text.secondary">
                    {project.location}
                </Typography>

                {price && <Typography className="project-card-price">{price}</Typography>}

                <Button
                    component={Link}
                    to={`/projects/${project.slug || project._id}`}
                    variant="contained"
                    className="project-card-button"
                >
                    View Details
                </Button>

            </CardContent>

        </Card>
    );
};

export default ProjectCard;