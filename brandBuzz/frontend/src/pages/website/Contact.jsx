import { useState } from "react";
import { useSearchParams } from "react-router-dom";
import { TextField, Button, Alert } from "@mui/material";

import { useCreateEnquiry } from "../../hooks/useEnquiries";
import { useCompany } from "../../hooks/useCompany";
import "../../styles/contact.css";

const EMPTY_FORM = { name: "", email: "", phone: "", subject: "", message: "", project: "" };

const Contact = () => {
    const [searchParams] = useSearchParams();
    const createEnquiry = useCreateEnquiry();
    const { data } = useCompany();
    const company = data?.company || {};

    const [form, setForm] = useState({
        ...EMPTY_FORM,
        project: searchParams.get("project") || ""
    });

    const handleChange = (e) => {
        setForm({ ...form, [e.target.name]: e.target.value });
    };

    const handleSubmit = (e) => {
        e.preventDefault();
        createEnquiry.mutate(form, { onSuccess: () => setForm(EMPTY_FORM) });
    };

    // shared props for every field
    const field = (name, label) => ({
        name,
        label,
        value: form[name],
        onChange: handleChange,
        fullWidth: true
    });

    return (
        <div className="contact-page">
            <div className="contact-wrap">
                <header>
                    <h1>Contact us</h1>
                    <p>Send us your questions or ask for a site visit.</p>
                </header>

                <form className="contact-form" onSubmit={handleSubmit}>
                    <TextField {...field("name", "Your name")} required />
                    <TextField {...field("phone", "Phone")} type="tel" required />
                    <TextField {...field("email", "Email")} type="email" required />
                    <TextField {...field("subject", "Subject")} />
                    <TextField {...field("message", "Message")} multiline rows={4} required className="contact-full" />

                    {createEnquiry.isError && (
                        <Alert severity="error" className="contact-full">
                            {createEnquiry.error?.response?.data?.message || "Enquiry submission failed."}
                        </Alert>
                    )}
                    {createEnquiry.isSuccess && (
                        <Alert severity="success" className="contact-full">
                            Enquiry submitted successfully!
                        </Alert>
                    )}

                    <Button
                        type="submit"
                        variant="contained"
                        disabled={createEnquiry.isPending}
                        className="contact-full contact-submit"
                    >
                        {createEnquiry.isPending ? "Submitting..." : "Submit enquiry"}
                    </Button>
                </form>

                <address className="contact-info">
                    {company.phone && <a href={`tel:${company.phone}`}>{company.phone}</a>}
                    {company.email && <a href={`mailto:${company.email}`}>{company.email}</a>}
                    {company.whatsapp && (
                        <a href={`https://wa.me/${company.whatsapp.replace(/\D/g, "")}`} target="_blank" rel="noreferrer">
                            WhatsApp us
                        </a>
                    )}
                    {company.mapUrl && (
                        <a href={company.mapUrl} target="_blank" rel="noreferrer">View on Google Maps</a>
                    )}
                    {company.address && <p>{company.address}</p>}
                </address>
            </div>
        </div>
    );
};

export default Contact;