import { Grid, Box, Typography } from "@mui/material";

const stats = [
    { number: "10+", label: "Years Experience" },
    { number: "25+", label: "Projects Delivered" },
    { number: "500+", label: "Happy Families" },
    { number: "100%", label: "Commitment" }
];

const StatsSection = () => {

    return (
        <Grid container spacing={3} className="stats-section">

            {stats.map((item) => (

                <Grid size={{ xs: 6, md: 3 }} key={item.label}>

                    <Box sx={{ textAlign: "center" }}>

                        <Typography variant="h3" fontWeight={800}>
                            {item.number}
                        </Typography>

                        <Typography color="text.secondary">
                            {item.label}
                        </Typography>

                    </Box>

                </Grid>

            ))}

        </Grid>
    );
};

export default StatsSection;