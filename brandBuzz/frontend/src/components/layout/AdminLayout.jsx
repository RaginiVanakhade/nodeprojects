import { Box, Toolbar } from "@mui/material";

import { Outlet } from "react-router-dom";

import AdminSidebar from "./AdminSidebar";

const AdminLayout = () => {

    return (
        <Box className="admin-layout">

            <AdminSidebar />

            <Box className="admin-content">

                <Toolbar />

                <Outlet />

            </Box>

        </Box>
    );
};

export default AdminLayout;