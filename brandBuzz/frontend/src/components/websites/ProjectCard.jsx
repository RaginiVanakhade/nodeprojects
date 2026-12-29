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
    const rawPrice = project.price
        ? String(project.price).replace(/[₹$€£¥]/g, "").trim()
        : "";
    const numericPrice = rawPrice.replace(/,/g, "");
    const price = /^\d+(?:\.\d+)?$/.test(numericPrice)
        ? new Intl.NumberFormat("en-IN", { maximumFractionDigits: 2 }).format(Number(numericPrice))
        : rawPrice;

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

                {price && (
                    <Box className="project-card-price">
                        <Typography component="span" className="project-card-price-label">
                            Price
                        </Typography>
                        <Typography component="span" className="project-card-price-value">
                            ₹ {price}
                        </Typography>
                    </Box>
                )}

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