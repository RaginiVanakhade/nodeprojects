import { useState } from "react";
import { useSearchParams } from "react-router-dom";

import {
    Container,
    Grid,
    TextField,
    Button,
    Typography,
    Box,
    Alert
} from "@mui/material";

import { useCreateEnquiry } from "../../hooks/useEnquiries";
import { useCompany } from "../../hooks/useCompany";

const Contact = () => {

    const [searchParams] = useSearchParams();

    const createEnquiry = useCreateEnquiry();
    const { data } = useCompany();

    const company = data?.company || {};

    const [form, setForm] = useState({
        name: "",
        email: "",
        phone: "",
        subject: "",
        message: "",
        project: searchParams.get("project") || ""
    });

    const handleChange = (e) => {
        setForm({
            ...form,
            [e.target.name]: e.target.value
        });
    };

    const handleSubmit = (e) => {
        e.preventDefault();

        createEnquiry.mutate(form, {
            onSuccess: () => {
                setForm({
                    name: "",
                    email: "",
                    phone: "",
                    subject: "",
                    message: "",
                    project: ""
                });
            }
        });
    };

    return (
        <Container maxWidth="lg" className="home-section">

            <Typography variant="h3" fontWeight={700}>
                Contact Us
            </Typography>

            <Typography mt={2}>
                Get in touch with our team.
            </Typography>

            <Grid container spacing={5} sx={{ mt: 3 }}>

                <Grid size={{ xs: 12, md: 5 }}>

                    <Typography variant="h5" fontWeight={700}>
                        Contact Information
                    </Typography>

                    <Typography mt={3}>
                        Phone: {company.phone}
                    </Typography>

                    <Typography mt={2}>
                        Email: {company.email}
                    </Typography>

                    <Typography mt={2}>
                        Address: {company.address}
                    </Typography>

                    {company.whatsapp && (
                        <Button
                            href={`https://wa.me/${company.whatsapp.replace(/\D/g, "")}`}
                            target="_blank"
                            variant="contained"
                            sx={{ mt: 3 }}
                        >
                            WhatsApp Us
                        </Button>
                    )}

                    {company.mapUrl && (
                        <Box mt={3}>
                            <Button
                                href={company.mapUrl}
                                target="_blank"
                            >
                                View Google Maps
                            </Button>
                        </Box>
                    )}

                </Grid>

                <Grid size={{ xs: 12, md: 7 }}>

                    <Box component="form" onSubmit={handleSubmit}>

                        <TextField
                            fullWidth
                            label="Your Name"
                            name="name"
                            value={form.name}
                            onChange={handleChange}
                            required
                            margin="normal"
                        />

                        <TextField
                            fullWidth
                            label="Email"
                            name="email"
                            type="email"
                            value={form.email}
                            onChange={handleChange}
                            required
                            margin="normal"
                        />

                        <TextField
                            fullWidth
                            label="Phone"
                            name="phone"
                            value={form.phone}
                            onChange={handleChange}
                            required
                            margin="normal"
                        />

                        <TextField
                            fullWidth
                            label="Subject"
                            name="subject"
                            value={form.subject}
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

                        {createEnquiry.isError && (
                            <Alert severity="error" sx={{ mt: 2 }}>
                                {createEnquiry.error?.response?.data?.message ||
                                    "Enquiry submission failed."}
                            </Alert>
                        )}

                        {createEnquiry.isSuccess && (
                            <Alert severity="success" sx={{ mt: 2 }}>
                                Enquiry submitted successfully!
                            </Alert>
                        )}

                        <Button
                            type="submit"
                            variant="contained"
                            fullWidth
                            disabled={createEnquiry.isPending}
                            sx={{ mt: 3 }}
                        >
                            {createEnquiry.isPending
                                ? "Submitting..."
                                : "Submit Enquiry"}
                        </Button>

                    </Box>

                </Grid>

            </Grid>

        </Container>
    );
};

export default Contact;