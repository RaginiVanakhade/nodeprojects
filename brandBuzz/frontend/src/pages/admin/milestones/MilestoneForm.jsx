import { useState, useEffect } from "react";

import {
    Paper,
    Box,
    TextField,
    Button,
    Typography,
    Switch,
    FormControlLabel,
    Alert
} from "@mui/material";

import { useNavigate, useParams } from "react-router-dom";

import {
    useAdminMilestones,
    useCreateMilestone,
    useUpdateMilestone
} from "../../../hooks/useMilestones";

const MilestoneForm = () => {

    const { id } = useParams();
    const navigate = useNavigate();

    const { data } = useAdminMilestones();

    const createMutation = useCreateMilestone();
    const updateMutation = useUpdateMilestone();

    const [form, setForm] = useState({
        year: "",
        title: "",
        description: "",
        isPublished: false
    });

    const [error, setError] = useState("");

    useEffect(() => {
        if (id && data?.milestones) {
            const item = data.milestones.find(x => x._id === id);

            if (item) {
                setForm({
                    year: item.year,
                    title: item.title,
                    description: item.description || "",
                    isPublished: item.isPublished
                });
            }
        }
    }, [id, data]);

    const handleSubmit = async (e) => {
        e.preventDefault();

        try {
            setError("");

            if (id) {
                await updateMutation.mutateAsync({ id, data: form });
            } else {
                await createMutation.mutateAsync(form);
            }

            navigate("/admin/milestones");

        } catch (err) {
            setError(err.response?.data?.message || "Unable to save milestone");
        }
    };

    return (
        <Paper sx={{ p: 4 }}>

            <Typography variant="h5" mb={3}>
                {id ? "Edit Milestone" : "Add Milestone"}
            </Typography>

            {error && <Alert severity="error">{error}</Alert>}

            <Box component="form" onSubmit={handleSubmit}>

                <TextField
                    fullWidth
                    label="Year"
                    value={form.year}
                    onChange={e => setForm({ ...form, year: e.target.value })}
                    required
                    margin="normal"
                />

                <TextField
                    fullWidth
                    label="Title"
                    value={form.title}
                    onChange={e => setForm({ ...form, title: e.target.value })}
                    required
                    margin="normal"
                />

                <TextField
                    fullWidth
                    multiline
                    rows={4}
                    label="Description"
                    value={form.description}
                    onChange={e => setForm({ ...form, description: e.target.value })}
                    margin="normal"
                />

                <FormControlLabel
                    control={
                        <Switch
                            checked={form.isPublished}
                            onChange={e =>
                                setForm({ ...form, isPublished: e.target.checked })
                            }
                        />
                    }
                    label="Publish Milestone"
                />

                <Button type="submit" variant="contained" fullWidth sx={{ mt: 3 }}>
                    Save Milestone
                </Button>

            </Box>

        </Paper>
    );
};

export default MilestoneForm;