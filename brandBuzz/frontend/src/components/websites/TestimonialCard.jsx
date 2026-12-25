import {
    Card,
    CardContent,
    Typography,
    Rating
} from "@mui/material";

const TestimonialCard = ({ testimonial }) => {

    return (
        <Card className="testimonial-card">

            <CardContent>

                <Rating
                    value={testimonial.rating || 5}
                    readOnly
                />

                <Typography mt={2}>
                    "{testimonial.message}"
                </Typography>

                <Typography variant="h6" mt={3}>
                    {testimonial.name}
                </Typography>

                <Typography color="text.secondary">
                    {testimonial.designation}
                </Typography>

            </CardContent>

        </Card>
    );
};

export default TestimonialCard;