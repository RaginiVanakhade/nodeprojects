import { useEffect, useState } from "react";

import {
    Box,
    TextField,
    Button,
    MenuItem,
    Typography,
    Paper,
    Alert
} from "@mui/material";

import { useNavigate, useParams } from "react-router-dom";

import {
    useProjectDetails,
    useCreateProject,
    useUpdateProject,
    useUploadProjectImages
} from "../../../hooks/useProjects";

import Loader from "../../../components/common/Loader";

const initialForm = {
    title: "",
    location: "",
    description: "",
    price: "",
    category: "Residential",
    status: "Upcoming",
    amenities: ""
};

const ProjectForm = () => {

    const { id } = useParams();

    const navigate = useNavigate();

    const { data, isLoading } = useProjectDetails(id);

    const createMutation = useCreateProject();
    const updateMutation = useUpdateProject();
    const uploadMutation = useUploadProjectImages();

    const [form, setForm] = useState(initialForm);
    const [images, setImages] = useState([]);
    const [error, setError] = useState("");

    useEffect(() => {
        if (data?.project) {
            const project = data.project;

            setForm({
                title: project.title || "",
                location: project.location || "",
                description: project.description || "",
                price: project.price || "",
                category: project.category || "Residential",
                status: project.status || "Upcoming",
                amenities: project.amenities?.join(", ") || ""
            });
        }
    }, [data]);

    if (id && isLoading) return <Loader />;

    const handleChange = (e) => {
        setForm({
            ...form,
            [e.target.name]: e.target.value
        });
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        setError("");

        const payload = {
            ...form,
            amenities: form.amenities
                .split(",")
                .map(item => item.trim())
                .filter(Boolean)
        };

        try {
            let projectId = id;

            if (id) {
                await updateMutation.mutateAsync({
                    id,
                    data: payload
                });
            } else {
                const response = await createMutation.mutateAsync(payload);
                projectId = response.project._id;
            }

            if (images.length && projectId) {
                await uploadMutation.mutateAsync({
                    id: projectId,
                    images
                });
            }

            navigate("/admin/projects");

        } catch (err) {
            setError(
                err.response?.data?.message || "Unable to save project"
            );
        }
    };

    return (
        <Paper sx={{ p: 3 }}>

            <Typography variant="h5" fontWeight={700} mb={3}>
                {id ? "Edit Project" : "Add Project"}
            </Typography>

            {error && <Alert severity="error">{error}</Alert>}

            <Box component="form" onSubmit={handleSubmit}>

                <TextField
                    fullWidth
                    label="Project Title"
                    name="title"
                    value={form.title}
                    onChange={handleChange}
                    required
                    margin="normal"
                />

                <TextField
                    fullWidth
                    label="Location"
                    name="location"
                    value={form.location}
                    onChange={handleChange}
                    required
                    margin="normal"
                />

                <TextField
                    fullWidth
                    multiline
                    rows={4}
                    label="Description"
                    name="description"
                    value={form.description}
                    onChange={handleChange}
                    required
                    margin="normal"
                />

                <TextField
                    fullWidth
                    label="Price"
                    name="price"
                    value={form.price}
                    onChange={handleChange}
                    margin="normal"
                />

                <TextField
                    select
                    fullWidth
                    label="Category"
                    name="category"
                    value={form.category}
                    onChange={handleChange}
                    margin="normal"
                >
                    <MenuItem value="Residential">Residential</MenuItem>
                    <MenuItem value="Commercial">Commercial</MenuItem>
                </TextField>

                <TextField
                    select
                    fullWidth
                    label="Status"
                    name="status"
                    value={form.status}
                    onChange={handleChange}
                    margin="normal"
                >
                    <MenuItem value="Ongoing">Ongoing</MenuItem>
                    <MenuItem value="Completed">Completed</MenuItem>
                    <MenuItem value="Upcoming">Upcoming</MenuItem>
                </TextField>

                <TextField
                    fullWidth
                    label="Amenities (comma separated)"
                    name="amenities"
                    value={form.amenities}
                    onChange={handleChange}
                    margin="normal"
                />

                <Button component="label" variant="outlined" sx={{ mt: 2 }}>
                    Select Project Images

                    <input
                        hidden
                        multiple
                        type="file"
                        accept="image/jpeg,image/png,image/webp"
                        onChange={(e) =>
                            setImages(Array.from(e.target.files || []))
                        }
                    />
                </Button>

                <Typography mt={1}>
                    {images.length} new images selected
                </Typography>

                <Button
                    type="submit"
                    variant="contained"
                    disabled={
                        createMutation.isPending ||
                        updateMutation.isPending ||
                        uploadMutation.isPending
                    }
                    sx={{ display: "block", mt: 3 }}
                >
                    {id ? "Update Project" : "Create Project"}
                </Button>

            </Box>

        </Paper>
    );
};

export default ProjectForm;