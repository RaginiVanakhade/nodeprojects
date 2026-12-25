import {
    Grid,
    Card,
    CardContent,
    Typography,
    Box
} from "@mui/material";

import PageTitle from "../../components/common/PageTitle";
import Loader from "../../components/common/Loader";
import ErrorMessage from "../../components/common/ErrorMessage";

import { useDashboard } from "../../hooks/useDashboard";

const Dashboard = () => {

    const { data, isLoading, isError } = useDashboard();

    if (isLoading) return <Loader />;

    if (isError) return <ErrorMessage />;

    const stats = data?.stats || {};

    const cards = [
        {
            title: "Total Projects",
            value: stats.totalProjects
        },
        {
            title: "Ongoing Projects",
            value: stats.ongoingProjects
        },
        {
            title: "Completed Projects",
            value: stats.completedProjects
        },
        {
            title: "Upcoming Projects",
            value: stats.upcomingProjects
        },
        {
            title: "Total Enquiries",
            value: stats.totalEnquiries
        },
        {
            title: "New Enquiries",
            value: stats.newEnquiries
        },
        {
            title: "Testimonials",
            value: stats.totalTestimonials
        }
    ];

    return (
        <Box>

            <PageTitle
                title="Dashboard"
                subtitle="Welcome to Brand Bugzz Admin Panel"
            />

            <Grid container spacing={3}>

                {cards.map((card) => (

                    <Grid size={{ xs: 12, sm: 6, lg: 3 }} key={card.title}>

                        <Card className="admin-card">

                            <CardContent>

                                <Typography color="text.secondary">
                                    {card.title}
                                </Typography>

                                <Typography variant="h4" fontWeight={700} mt={2}>
                                    {card.value ?? 0}
                                </Typography>

                            </CardContent>

                        </Card>

                    </Grid>

                ))}

            </Grid>

        </Box>
    );
};

export default Dashboard;