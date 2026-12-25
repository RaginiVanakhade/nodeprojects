import {
    Box,
    Paper,
    Table,
    TableHead,
    TableBody,
    TableRow,
    TableCell,
    Button,
    Chip,
    IconButton
} from "@mui/material";

import { Delete, Visibility } from "@mui/icons-material";

import { useNavigate } from "react-router-dom";

import PageTitle from "../../../components/common/PageTitle";
import Loader from "../../../components/common/Loader";

import {
    useEnquiries,
    useDeleteEnquiry
} from "../../../hooks/useEnquiries";

const EnquiryList = () => {

    const navigate = useNavigate();

    const { data, isLoading } = useEnquiries();
    const deleteMutation = useDeleteEnquiry();

    if (isLoading) return <Loader />;

    const enquiries = data?.enquiries || [];

    const handleDelete = (id) => {
        if (window.confirm("Delete this enquiry?")) {
            deleteMutation.mutate(id);
        }
    };

    return (
        <Box>

            <PageTitle
                title="Enquiries"
                subtitle="Manage customer enquiries"
            />

            <Paper sx={{ overflowX: "auto" }}>

                <Table>

                    <TableHead>
                        <TableRow>
                            <TableCell>Name</TableCell>
                            <TableCell>Email</TableCell>
                            <TableCell>Phone</TableCell>
                            <TableCell>Project</TableCell>
                            <TableCell>Status</TableCell>
                            <TableCell>Actions</TableCell>
                        </TableRow>
                    </TableHead>

                    <TableBody>

                        {enquiries.map((item) => (

                            <TableRow key={item._id}>

                                <TableCell>{item.name}</TableCell>
                                <TableCell>{item.email}</TableCell>
                                <TableCell>{item.phone}</TableCell>

                                <TableCell>
                                    {item.project?.title || "General Enquiry"}
                                </TableCell>

                                <TableCell>
                                    <Chip label={item.status} />
                                </TableCell>

                                <TableCell>

                                    <IconButton
                                        onClick={() =>
                                            navigate(`/admin/enquiries/${item._id}`)
                                        }
                                    >
                                        <Visibility />
                                    </IconButton>

                                    <IconButton
                                        color="error"
                                        onClick={() => handleDelete(item._id)}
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

export default EnquiryList;