import { useState, useEffect } from "react";

import {
    Paper,
    Box,
    TextField,
    Button,
    Typography,
    Rating,
    Alert,
    FormControlLabel,
    Switch
} from "@mui/material";

import { useNavigate, useParams } from "react-router-dom";

import {
    useAdminTestimonials,
    useCreateTestimonial,
    useUpdateTestimonial
} from "../../../hooks/useTestimonials";

const TestimonialForm = () => {

    const { id } = useParams();
    const navigate = useNavigate();

    const { data } = useAdminTestimonials();

    const createMutation = useCreateTestimonial();
    const updateMutation = useUpdateTestimonial();

    const [form, setForm] = useState({
        name: "",
        designation: "Customer",
        message: "",
        rating: 5,
        image: "",
        isPublished: false
    });

    const [error, setError] = useState("");

    useEffect(() => {
        if (id && data?.testimonials) {
            const item = data.testimonials.find(x => x._id === id);

            if (item) {
                setForm({
                    name: item.name || "",
                    designation: item.designation || "Customer",
                    message: item.message || "",
                    rating: item.rating || 5,
                    image: item.image || "",
                    isPublished: item.isPublished || false
                });
            }
        }
    }, [id, data]);

    const handleChange = (e) => {
        setForm({
            ...form,
            [e.target.name]: e.target.value
        });
    };

    const handleSubmit = async (e) => {
        e.preventDefault();

        try {
            setError("");

            if (id) {
                await updateMutation.mutateAsync({ id, data: form });
            } else {
                await createMutation.mutateAsync(form);
            }

            navigate("/admin/testimonials");

        } catch (err) {
            setError(err.response?.data?.message || "Unable to save testimonial");
        }
    };

    return (
        <Paper sx={{ p: 4 }}>

            <Typography variant="h5" fontWeight={700} mb={3}>
                {id ? "Edit Testimonial" : "Add Testimonial"}
            </Typography>

            {error && <Alert severity="error">{error}</Alert>}

            <Box component="form" onSubmit={handleSubmit}>

                <TextField
                    fullWidth
                    label="Customer Name"
                    name="name"
                    value={form.name}
                    onChange={handleChange}
                    required
                    margin="normal"
                />

                <TextField
                    fullWidth
                    label="Designation"
                    name="designation"
                    value={form.designation}
                    onChange={handleChange}
                    margin="normal"
                />

                <TextField
                    fullWidth
                    multiline
                    rows={4}
                    label="Message"
                    name="message"
                    value={form.message}
                    onChange={handleChange}
                    required
                    margin="normal"
                />

                <Typography mt={2}>Rating</Typography>

                <Rating
                    value={form.rating}
                    onChange={(event, value) =>
                        setForm({ ...form, rating: value || 5 })
                    }
                />

                <TextField
                    fullWidth
                    label="Image URL"
                    name="image"
                    value={form.image}
                    onChange={handleChange}
                    margin="normal"
                />

                <FormControlLabel
                    control={
                        <Switch
                            checked={form.isPublished}
                            onChange={(e) =>
                                setForm({
                                    ...form,
                                    isPublished: e.target.checked
                                })
                            }
                        />
                    }
                    label="Publish Testimonial"
                />

                <Button type="submit" variant="contained" fullWidth sx={{ mt: 3 }}>
                    {id ? "Update Testimonial" : "Save Testimonial"}
                </Button>

            </Box>

        </Paper>
    );
};

export default TestimonialForm;