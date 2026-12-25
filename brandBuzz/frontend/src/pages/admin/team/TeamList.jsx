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
    useAdminTeam,
    useDeleteTeam
} from "../../../hooks/useTeam";

const TeamList = () => {

    const navigate = useNavigate();

    const { data, isLoading } = useAdminTeam();
    const deleteMutation = useDeleteTeam();

    if (isLoading) return <Loader />;

    const members = data?.teamMembers || [];

    return (
        <Box>

            <PageTitle title="Team Management" />

            <Button
                variant="contained"
                startIcon={<Add />}
                onClick={() => navigate("/admin/team/add")}
                sx={{ mb: 3 }}
            >
                Add Team Member
            </Button>

            <Paper sx={{ overflowX: "auto" }}>

                <Table>

                    <TableHead>
                        <TableRow>
                            <TableCell>Name</TableCell>
                            <TableCell>Designation</TableCell>
                            <TableCell>Published</TableCell>
                            <TableCell>Actions</TableCell>
                        </TableRow>
                    </TableHead>

                    <TableBody>

                        {members.map(member => (

                            <TableRow key={member._id}>

                                <TableCell>{member.name}</TableCell>

                                <TableCell>{member.designation}</TableCell>

                                <TableCell>
                                    <Chip
                                        label={member.isPublished ? "Published" : "Draft"}
                                    />
                                </TableCell>

                                <TableCell>

                                    <IconButton
                                        onClick={() =>
                                            navigate(`/admin/team/edit/${member._id}`)
                                        }
                                    >
                                        <Edit />
                                    </IconButton>

                                    <IconButton
                                        color="error"
                                        onClick={() => {
                                            if (window.confirm("Delete team member?")) {
                                                deleteMutation.mutate(member._id);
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

export default TeamList;