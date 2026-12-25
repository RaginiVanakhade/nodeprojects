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
    useAdminTeam,
    useCreateTeam,
    useUpdateTeam
} from "../../../hooks/useTeam";

const TeamForm = () => {

    const { id } = useParams();
    const navigate = useNavigate();

    const { data } = useAdminTeam();

    const createMutation = useCreateTeam();
    const updateMutation = useUpdateTeam();

    const [form, setForm] = useState({
        name: "",
        designation: "",
        description: "",
        image: "",
        isPublished: false
    });

    const [error, setError] = useState("");

    useEffect(() => {
        if (id && data?.teamMembers) {
            const member = data.teamMembers.find(x => x._id === id);

            if (member) {
                setForm({
                    name: member.name || "",
                    designation: member.designation || "",
                    description: member.description || "",
                    image: member.image || "",
                    isPublished: member.isPublished || false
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

            navigate("/admin/team");

        } catch (err) {
            setError(err.response?.data?.message || "Unable to save team member");
        }
    };

    return (
        <Paper sx={{ p: 4 }}>

            <Typography variant="h5" mb={3}>
                {id ? "Edit Team Member" : "Add Team Member"}
            </Typography>

            {error && <Alert severity="error">{error}</Alert>}

            <Box component="form" onSubmit={handleSubmit}>

                <TextField
                    fullWidth
                    label="Name"
                    value={form.name}
                    onChange={e => setForm({ ...form, name: e.target.value })}
                    required
                    margin="normal"
                />

                <TextField
                    fullWidth
                    label="Designation"
                    value={form.designation}
                    onChange={e => setForm({ ...form, designation: e.target.value })}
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

                <TextField
                    fullWidth
                    label="Image URL"
                    value={form.image}
                    onChange={e => setForm({ ...form, image: e.target.value })}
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
                    label="Publish Team Member"
                />

                <Button type="submit" variant="contained" fullWidth sx={{ mt: 3 }}>
                    Save Team Member
                </Button>

            </Box>

        </Paper>
    );
};

export default TeamForm;