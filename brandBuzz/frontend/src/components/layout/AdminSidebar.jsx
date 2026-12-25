import {
    Drawer,
    List,
    ListItemButton,
    ListItemText,
    Toolbar
} from "@mui/material";

import { NavLink } from "react-router-dom";

const menuItems = [
    { title: "Dashboard", path: "/admin/dashboard" },
    { title: "Projects", path: "/admin/projects" },
    { title: "Enquiries", path: "/admin/enquiries" },
    { title: "Testimonials", path: "/admin/testimonials" },
    { title: "Milestones", path: "/admin/milestones" },
    { title: "Team", path: "/admin/team" },
    { title: "Company Settings", path: "/admin/company" }
];

const AdminSidebar = () => {

    return (
        <Drawer
            variant="permanent"
            className="admin-sidebar"
        >
            <Toolbar>
                <strong>BRAND BUGZZ</strong>
            </Toolbar>

            <List>
                {menuItems.map((item) => (
                    <ListItemButton
                        key={item.path}
                        component={NavLink}
                        to={item.path}
                    >
                        <ListItemText primary={item.title} />
                    </ListItemButton>
                ))}
            </List>

        </Drawer>
    );
};

export default AdminSidebar;