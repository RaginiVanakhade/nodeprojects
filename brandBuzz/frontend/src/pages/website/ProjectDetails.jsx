import {
    Container,
    Grid,
    Typography,
    Button,
    Box,
    Chip
} from "@mui/material";

import { useParams, Link } from "react-router-dom";

import { useProjectDetails } from "../../hooks/useProjects";

import Loader from "../../components/common/Loader";
import ErrorMessage from "../../components/common/ErrorMessage";

import { getImageUrl } from "../../utils/imageUrl";

const ProjectDetails = () => {

    const { id } = useParams();

    const { data, isLoading, isError } = useProjectDetails(id);

    if (isLoading) return <Loader />;

    if (isError || !data?.project) {
        return <ErrorMessage message="Project not found." />;
    }

    const project = data.project;

    return (
        <Container maxWidth="lg" className="home-section">

            <Typography variant="h3" fontWeight={700}>
                {project.title}
            </Typography>

            <Typography color="text.secondary" mt={1}>
                {project.location}
            </Typography>

            <Box mt={2}>
                <Chip label={project.status} color="primary" />
            </Box>

            <Grid container spacing={3} sx={{ mt: 3 }}>

                {project.images?.map((image, index) => (
                    <Grid size={{ xs: 12, sm: 6, md: 4 }} key={image._id || index}>
                        <img
                            src={getImageUrl(image.url)}
                            alt={project.title}
                            className="project-detail-image"
                        />
                    </Grid>
                ))}

            </Grid>

            <Box sx={{ mt: 5, textAlign: "left" }}>

                <Typography variant="h5" fontWeight={700}>
                    Project Description
                </Typography>

                <Typography mt={2}>
                    {project.description}
                </Typography>

                <Typography variant="h5" mt={4} fontWeight={700}>
                    Price
                </Typography>

                <Typography mt={1}>
                    {project.price || "Contact us for pricing"}
                </Typography>

                <Typography variant="h5" mt={4} fontWeight={700}>
                    Amenities
                </Typography>

                {project.amenities?.map((item, index) => (
                    <Chip
                        key={index}
                        label={item}
                        sx={{ mr: 1, mt: 2 }}
                    />
                ))}

                <Box mt={5}>
                    <Button
                        component={Link}
                        to={`/contact?project=${project._id}`}
                        variant="contained"
                        size="large"
                    >
                        Enquire About This Project
                    </Button>
                </Box>

            </Box>

        </Container>
    );
};

export default ProjectDetails;