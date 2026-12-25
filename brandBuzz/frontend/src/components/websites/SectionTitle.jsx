import { Box, Typography } from "@mui/material";

const SectionTitle = ({ title, subtitle }) => {
    return (
        <Box className="section-title">
            <Typography variant="h3" fontWeight={700}>
                {title}
            </Typography>

            <Typography color="text.secondary" mt={1}>
                {subtitle}
            </Typography>
        </Box>
    );
};

export default SectionTitle;