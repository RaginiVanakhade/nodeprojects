import {
    Card,
    CardMedia,
    CardContent,
    Typography,
    Button,
    Chip
} from "@mui/material";

import { Link } from "react-router-dom";

import { getImageUrl } from "../../utils/imageUrl";

const ProjectCard = ({ project }) => {

    return (
        <Card className="project-card">

            <CardMedia
                component="img"
                height="220"
                image={getImageUrl(project.images?.[0]?.url)}
                alt={project.title}
            />

            <CardContent>

                <Chip
                    label={project.status}
                    color="primary"
                    size="small"
                />

                <Typography variant="h6" mt={2} fontWeight={700}>
                    {project.title}
                </Typography>

                <Typography color="text.secondary">
                    {project.location}
                </Typography>

                <Typography mt={1}>
                    {project.price}
                </Typography>

                <Button
                    component={Link}
                    to={`/projects/${project.slug || project._id}`}
                    sx={{ mt: 2 }}
                    variant="contained"
                >
                    View Details
                </Button>

            </CardContent>

        </Card>
    );
};

export default ProjectCard;