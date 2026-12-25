import { useEffect, useState } from "react";

import {
    Paper,
    Box,
    Typography,
    TextField,
    Button,
    Alert
} from "@mui/material";

import {
    useCompany,
    useUpdateCompany
} from "../../../hooks/useCompany";

import Loader from "../../../components/common/Loader";

const CompanySettings = () => {

    const { data, isLoading, isError } = useCompany();

    const updateMutation = useUpdateCompany();

    const [form, setForm] = useState({
        companyName: "",
        description: "",
        vision: "",
        mission: "",
        phone: "",
        email: "",
        address: "",
        whatsapp: "",
        mapUrl: ""
    });

    useEffect(() => {
        if (data?.company) {
            setForm(prev => ({
                ...prev,
                ...data.company
            }));
        }
    }, [data]);

    if (isLoading) return <Loader />;

    if (isError) {
        return <Alert severity="error">Unable to load company information.</Alert>;
    }

    const handleChange = (e) => {
        setForm({
            ...form,
            [e.target.name]: e.target.value
        });
    };

    const handleSubmit = (e) => {
        e.preventDefault();

        updateMutation.mutate(form);
    };

    const fields = [
        { name: "companyName", label: "Company Name" },
        { name: "description", label: "Description", multiline: true },
        { name: "vision", label: "Vision", multiline: true },
        { name: "mission", label: "Mission", multiline: true },
        { name: "phone", label: "Phone Number" },
        { name: "email", label: "Email" },
        { name: "address", label: "Address", multiline: true },
        { name: "whatsapp", label: "WhatsApp Number" },
        { name: "mapUrl", label: "Google Maps URL" }
    ];

    return (
        <Paper sx={{ p: 4 }}>

            <Typography variant="h5" fontWeight={700} mb={3}>
                Company Settings
            </Typography>

            {updateMutation.isSuccess && (
                <Alert severity="success" sx={{ mb: 2 }}>
                    Company information updated successfully!
                </Alert>
            )}

            {updateMutation.isError && (
                <Alert severity="error" sx={{ mb: 2 }}>
                    {updateMutation.error?.response?.data?.message ||
                        "Unable to update company information."}
                </Alert>
            )}

            <Box component="form" onSubmit={handleSubmit}>

                {fields.map(field => (

                    <TextField
                        key={field.name}
                        fullWidth
                        name={field.name}
                        label={field.label}
                        value={form[field.name] || ""}
                        onChange={handleChange}
                        multiline={field.multiline || false}
                        rows={field.multiline ? 3 : 1}
                        margin="normal"
                    />

                ))}

                <Button
                    type="submit"
                    variant="contained"
                    disabled={updateMutation.isPending}
                    sx={{ mt: 3 }}
                >
                    {updateMutation.isPending
                        ? "Saving..."
                        : "Save Company Information"}
                </Button>

            </Box>

        </Paper>
    );
};

export default CompanySettings;