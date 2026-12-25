import { Box, Typography } from "@mui/material";

const PageTitle = ({ title, subtitle }) => {
    return (
        <Box mb={3}>
            <Typography variant="h4" fontWeight={700}>
                {title}
            </Typography>

            {subtitle && (
                <Typography color="text.secondary">
                    {subtitle}
                </Typography>
            )}
        </Box>
    );
};

export default PageTitle;