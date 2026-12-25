import { useState } from "react";
import {
    Container,
    Paper,
    Typography,
    TextField,
    Button,
    Alert,
    Box
} from "@mui/material";

import { useNavigate } from "react-router-dom";
import { useAuthContext } from "../../context/AuthContext";

const Login = () => {

    const navigate = useNavigate();
    const { login } = useAuthContext();

    const [form, setForm] = useState({
        email: "",
        password: ""
    });

    const [error, setError] = useState("");

    const [loading, setLoading] = useState(false);

    const handleSubmit = async (e) => {
        e.preventDefault();

        try {
            setLoading(true);
            setError("");

            await login(form);

            navigate("/admin/dashboard");

        } catch (err) {
            setError(
                err.response?.data?.message || "Login failed"
            );
        } finally {
            setLoading(false);
        }
    };

    return (
        <Container maxWidth="sm" className="admin-login">

            <Paper elevation={4} sx={{ p: 4, width: "100%" }}>

                <Typography
                    variant="h4"
                    fontWeight={700}
                    sx={{ textAlign: "center" }}
                >
                    Admin Login
                </Typography>

                <Typography
                    sx={{ textAlign: "center", mt: 1 }}
                    color="text.secondary"
                >
                    Brand Bugzz Administration
                </Typography>

                {error && (
                    <Alert severity="error" sx={{ mt: 3 }}>
                        {error}
                    </Alert>
                )}

                <Box component="form" onSubmit={handleSubmit} mt={3}>

                    <TextField
                        fullWidth
                        label="Email"
                        type="email"
                        value={form.email}
                        onChange={(e) =>
                            setForm({ ...form, email: e.target.value })
                        }
                        required
                        margin="normal"
                    />

                    <TextField
                        fullWidth
                        label="Password"
                        type="password"
                        value={form.password}
                        onChange={(e) =>
                            setForm({ ...form, password: e.target.value })
                        }
                        required
                        margin="normal"
                    />

                    <Button
                        fullWidth
                        type="submit"
                        variant="contained"
                        disabled={loading}
                        sx={{ mt: 3 }}
                    >
                        {loading ? "Logging in..." : "Login"}
                    </Button>

                </Box>

            </Paper>

        </Container>
    );
};

export default Login;