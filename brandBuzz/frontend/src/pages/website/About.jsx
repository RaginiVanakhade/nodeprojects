import {
    Container,
    Typography,
    Grid,
    Card,
    CardContent,
    CardMedia,
    Box
} from "@mui/material";

import { useCompany } from "../../hooks/useCompany";
import { useMilestones } from "../../hooks/useMilestones";
import { useTeam } from "../../hooks/useTeam";

import SectionTitle from "../../components/websites/SectionTitle.jsx";
import Loader from "../../components/common/Loader";
import ErrorMessage from "../../components/common/ErrorMessage";
import { getImageUrl } from "../../utils/imageUrl";

const About = () => {

    const companyQuery = useCompany();
    const milestoneQuery = useMilestones();
    const teamQuery = useTeam();

    if (
        companyQuery.isLoading ||
        milestoneQuery.isLoading ||
        teamQuery.isLoading
    ) {
        return <Loader />;
    }

    if (
        companyQuery.isError ||
        milestoneQuery.isError ||
        teamQuery.isError
    ) {
        return <ErrorMessage message="Unable to load About Us." />;
    }

    const company = companyQuery.data?.company || {};
    const milestones = milestoneQuery.data?.milestones || [];
    const team = teamQuery.data?.teamMembers || [];

    return (
        <Container maxWidth="lg" className="home-section">

            <SectionTitle
                title="About Our Company"
                subtitle="Building trust through quality and innovation."
            />

            <Typography variant="h4" fontWeight={700} mb={2}>
                {company.companyName}
            </Typography>

            <Typography component="p" sx={{ mb: 2 }}>
                {company.description}
            </Typography>

            <Grid container spacing={3} sx={{ mt: 3 }}>

                <Grid size={{ xs: 12, md: 6 }}>
                    <Card className="admin-card">
                        <CardContent>
                            <Typography variant="h5" fontWeight={700}>
                                Our Vision
                            </Typography>

                            <Typography mt={2}>
                                {company.vision}
                            </Typography>
                        </CardContent>
                    </Card>
                </Grid>

                <Grid size={{ xs: 12, md: 6 }}>
                    <Card className="admin-card">
                        <CardContent>
                            <Typography variant="h5" fontWeight={700}>
                                Our Mission
                            </Typography>

                            <Typography mt={2}>
                                {company.mission}
                            </Typography>
                        </CardContent>
                    </Card>
                </Grid>

            </Grid>

            <Box mt={8}>
                <SectionTitle
                    title="Our Journey"
                    subtitle="Our company milestones"
                />

                {milestones.map((item) => (
                    <Card key={item._id} sx={{ mb: 2 }}>
                        <CardContent>
                            <Typography color="primary" fontWeight={700}>
                                {item.year}
                            </Typography>

                            <Typography variant="h6">
                                {item.title}
                            </Typography>

                            <Typography>
                                {item.description}
                            </Typography>
                        </CardContent>
                    </Card>
                ))}
            </Box>

            <Box mt={8}>
                <SectionTitle
                    title="Our Leadership"
                    subtitle="Meet our team"
                />

                <Grid container spacing={3}>
                    {team.map((member) => (
                        <Grid size={{ xs: 12, sm: 6, md: 4 }} key={member._id}>
                            <Card>
                                <CardMedia
                                    component="img"
                                    height="250"
                                    image={getImageUrl(member.image)}
                                    alt={member.name}
                                />

                                <CardContent>
                                    <Typography variant="h6">
                                        {member.name}
                                    </Typography>

                                    <Typography color="primary">
                                        {member.designation}
                                    </Typography>

                                    <Typography mt={1}>
                                        {member.description}
                                    </Typography>
                                </CardContent>
                            </Card>
                        </Grid>
                    ))}
                </Grid>
            </Box>

        </Container>
    );
};

export default About;