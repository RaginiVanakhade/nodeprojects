import {
    Box,
    Button,
    Table,
    TableHead,
    TableBody,
    TableRow,
    TableCell,
    Paper,
    Chip,
    IconButton
} from "@mui/material";

import {
    Add,
    Edit,
    Delete
} from "@mui/icons-material";

import { useNavigate } from "react-router-dom";

import PageTitle from "../../../components/common/PageTitle";
import Loader from "../../../components/common/Loader";

import { useAdminProjects } from "../../../hooks/useProjects";
import {
    useDeleteProject,
    usePublishProject
} from "../../../hooks/useProjects";

const STATUS_COLORS = {
    Upcoming: "secondary",
    Ongoing: "error",
    Completed: "success"
};

const ProjectList = () => {

    const navigate = useNavigate();

    const { data, isLoading } = useAdminProjects();

    const deleteMutation = useDeleteProject();
    const publishMutation = usePublishProject();

    if (isLoading) return <Loader />;

    const projects = data?.projects || [];

    const handleDelete = (id) => {
        if (window.confirm("Are you sure you want to delete this project?")) {
            deleteMutation.mutate(id);
        }
    };

    return (
        <Box>

            <PageTitle
                title="Projects"
                subtitle="Manage all real estate projects"
            />

            <Button
                variant="contained"
                startIcon={<Add />}
                onClick={() => navigate("/admin/projects/add")}
                sx={{ mb: 3 }}
            >
                Add Project
            </Button>

            <Paper sx={{ overflowX: "auto" }}>

                <Table>

                    <TableHead>
                        <TableRow>
                            <TableCell>Project Name</TableCell>
                            <TableCell>Location</TableCell>
                            <TableCell>Status</TableCell>
                            <TableCell>Published</TableCell>
                            <TableCell>Actions</TableCell>
                        </TableRow>
                    </TableHead>

                    <TableBody>

                        {projects.map((project) => (

                            <TableRow key={project._id}>

                                <TableCell>{project.title}</TableCell>

                                <TableCell>{project.location}</TableCell>

                                <TableCell>
                                    <Chip
                                        label={project.status}
                                        color={STATUS_COLORS[project.status] || "default"}
                                        variant="outlined"
                                    />
                                </TableCell>

                                <TableCell>
                                    <Button
                                        size="small"
                                        color={project.isPublished ? "warning" : "success"}
                                        variant={project.isPublished ? "outlined" : "contained"}
                                        onClick={() => publishMutation.mutate({
                                            id: project._id,
                                            isPublished: !project.isPublished
                                        })}
                                    >
                                        {project.isPublished ? "Unpublish" : "Publish"}
                                    </Button>
                                </TableCell>

                                <TableCell>

                                    <IconButton
                                        onClick={() =>
                                            navigate(`/admin/projects/edit/${project._id}`)
                                        }
                                    >
                                        <Edit />
                                    </IconButton>

                                    <IconButton
                                        color="error"
                                        onClick={() => handleDelete(project._id)}
                                    >
                                        <Delete />
                                    </IconButton>

                                </TableCell>

                            </TableRow>

                        ))}

                    </TableBody>

                </Table>

            </Paper>

        </Box>
    );
};

export default ProjectList;