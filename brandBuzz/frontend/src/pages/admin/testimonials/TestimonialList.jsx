import {
    Box,
    Paper,
    Table,
    TableHead,
    TableBody,
    TableRow,
    TableCell,
    Button,
    IconButton,
    Chip
} from "@mui/material";

import { Add, Edit, Delete } from "@mui/icons-material";

import { useNavigate } from "react-router-dom";

import PageTitle from "../../../components/common/PageTitle";
import Loader from "../../../components/common/Loader";

import {
    useAdminTestimonials,
    useDeleteTestimonial,
    usePublishTestimonial
} from "../../../hooks/useTestimonials";

const TestimonialList = () => {

    const navigate = useNavigate();

    const { data, isLoading } = useAdminTestimonials();

    const deleteMutation = useDeleteTestimonial();
    const publishMutation = usePublishTestimonial();

    if (isLoading) return <Loader />;

    const testimonials = data?.testimonials || [];

    return (
        <Box>

            <PageTitle title="Testimonials" />

            <Button
                variant="contained"
                startIcon={<Add />}
                onClick={() => navigate("/admin/testimonials/add")}
                sx={{ mb: 3 }}
            >
                Add Testimonial
            </Button>

            <Paper sx={{ overflowX: "auto" }}>

                <Table>

                    <TableHead>
                        <TableRow>
                            <TableCell>Name</TableCell>
                            <TableCell>Designation</TableCell>
                            <TableCell>Rating</TableCell>
                            <TableCell>Published</TableCell>
                            <TableCell>Actions</TableCell>
                        </TableRow>
                    </TableHead>

                    <TableBody>

                        {testimonials.map(item => (

                            <TableRow key={item._id}>

                                <TableCell>{item.name}</TableCell>

                                <TableCell>{item.designation}</TableCell>

                                <TableCell>{item.rating}</TableCell>

                                <TableCell>
                                    <Chip
                                        label={item.isPublished ? "Published" : "Draft"}
                                        color={item.isPublished ? "success" : "default"}
                                    />
                                </TableCell>

                                <TableCell>

                                    <Button
                                        size="small"
                                        onClick={() =>
                                            publishMutation.mutate({
                                                id: item._id,
                                                isPublished: !item.isPublished
                                            })
                                        }
                                    >
                                        {item.isPublished ? "Unpublish" : "Publish"}
                                    </Button>

                                    <IconButton
                                        onClick={() =>
                                            navigate(`/admin/testimonials/edit/${item._id}`)
                                        }
                                    >
                                        <Edit />
                                    </IconButton>

                                    <IconButton
                                        color="error"
                                        onClick={() => {
                                            if (window.confirm("Delete testimonial?")) {
                                                deleteMutation.mutate(item._id);
                                            }
                                        }}
                                    >
                                        <Delete />
                                    </IconButton>

                                </TableCell>

                            </TableRow>

                        ))}

                    </TableBody>

                </Table>

            </Paper>

        </Box>
    );
};

export default TestimonialList;