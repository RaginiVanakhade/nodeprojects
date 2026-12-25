import {
    Box,
    Paper,
    Table,
    TableHead,
    TableBody,
    TableRow,
    TableCell,
    Button,
    IconButton
} from "@mui/material";

import { Add, Edit, Delete } from "@mui/icons-material";

import { useNavigate } from "react-router-dom";

import PageTitle from "../../../components/common/PageTitle";
import Loader from "../../../components/common/Loader";

import {
    useAdminMilestones,
    useDeleteMilestone
} from "../../../hooks/useMilestones";

const MilestoneList = () => {

    const navigate = useNavigate();

    const { data, isLoading } = useAdminMilestones();
    const deleteMutation = useDeleteMilestone();

    if (isLoading) return <Loader />;

    const milestones = data?.milestones || [];

    return (
        <Box>

            <PageTitle title="Milestones" />

            <Button
                variant="contained"
                startIcon={<Add />}
                onClick={() => navigate("/admin/milestones/add")}
                sx={{ mb: 3 }}
            >
                Add Milestone
            </Button>

            <Paper sx={{ overflowX: "auto" }}>

                <Table>

                    <TableHead>
                        <TableRow>
                            <TableCell>Year</TableCell>
                            <TableCell>Title</TableCell>
                            <TableCell>Description</TableCell>
                            <TableCell>Actions</TableCell>
                        </TableRow>
                    </TableHead>

                    <TableBody>

                        {milestones.map(item => (

                            <TableRow key={item._id}>

                                <TableCell>{item.year}</TableCell>
                                <TableCell>{item.title}</TableCell>
                                <TableCell>{item.description}</TableCell>

                                <TableCell>

                                    <IconButton
                                        onClick={() =>
                                            navigate(`/admin/milestones/edit/${item._id}`)
                                        }
                                    >
                                        <Edit />
                                    </IconButton>

                                    <IconButton
                                        color="error"
                                        onClick={() => {
                                            if (window.confirm("Delete milestone?")) {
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

export default MilestoneList;