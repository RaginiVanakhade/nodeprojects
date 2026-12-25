import { useState, useEffect } from "react";

import {
    Paper,
    Typography,
    Box,
    MenuItem,
    TextField,
    Button,
    Alert
} from "@mui/material";

import { useParams, useNavigate } from "react-router-dom";

import {
    useEnquiryDetails,
    useUpdateEnquiryStatus
} from "../../../hooks/useEnquiries";

import Loader from "../../../components/common/Loader";

const EnquiryDetails = () => {

    const { id } = useParams();
    const navigate = useNavigate();

    const { data, isLoading } = useEnquiryDetails(id);

    const updateMutation = useUpdateEnquiryStatus();

    const [status, setStatus] = useState("New");
    const [error, setError] = useState("");

    useEffect(() => {
        if (data?.enquiry) {
            setStatus(data.enquiry.status);
        }
    }, [data]);

    if (isLoading) return <Loader />;

    const enquiry = data?.enquiry;

    if (!enquiry) {
        return <Alert severity="error">Enquiry not found</Alert>;
    }

    const handleUpdate = async () => {
        try {
            setError("");

            await updateMutation.mutateAsync({
                id,
                status
            });

            navigate("/admin/enquiries");

        } catch (err) {
            setError(
                err.response?.data?.message || "Status update failed"
            );
        }
    };

    return (
        <Paper sx={{ p: 4 }}>

            <Typography variant="h5" fontWeight={700}>
                Enquiry Details
            </Typography>

            <Typography mt={3}>Name: {enquiry.name}</Typography>
            <Typography>Email: {enquiry.email}</Typography>
            <Typography>Phone: {enquiry.phone}</Typography>
            <Typography>
                Project: {enquiry.project?.title || "General Enquiry"}
            </Typography>
            <Typography>Subject: {enquiry.subject}</Typography>

            <Typography mt={3} fontWeight={700}>
                Message
            </Typography>

            <Typography>{enquiry.message}</Typography>

            <Box sx={{ mt: 4, maxWidth: 300 }}>

                <TextField
                    select
                    fullWidth
                    label="Enquiry Status"
                    value={status}
                    onChange={(e) => setStatus(e.target.value)}
                >
                    <MenuItem value="New">New</MenuItem>
                    <MenuItem value="Contacted">Contacted</MenuItem>
                    <MenuItem value="In Progress">In Progress</MenuItem>
                    <MenuItem value="Closed">Closed</MenuItem>
                </TextField>

                {error && (
                    <Alert severity="error" sx={{ mt: 2 }}>
                        {error}
                    </Alert>
                )}

                <Button
                    variant="contained"
                    onClick={handleUpdate}
                    disabled={updateMutation.isPending}
                    sx={{ mt: 2 }}
                >
                    Update Status
                </Button>

            </Box>

        </Paper>
    );
};

export default EnquiryDetails;