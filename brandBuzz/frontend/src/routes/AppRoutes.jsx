import { Routes, Route } from "react-router-dom";

// Website
import WebsiteLayout from "../components/layout/WebsiteLayout";

import Home from "../pages/website/Home";
import About from "../pages/website/About";
import Projects from "../pages/website/Projects";
import ProjectDetails from "../pages/website/ProjectDetails";
import Contact from "../pages/website/Contact";

// Admin
import Login from "../pages/admin/Login";
import Dashboard from "../pages/admin/Dashboard";

import ProjectList from "../pages/admin/projects/ProjectList";
import ProjectForm from "../pages/admin/projects/ProjectForm";

import EnquiryList from "../pages/admin/enquiries/EnquiryList";
import EnquiryDetails from "../pages/admin/enquiries/EnquiryDetails";

import TestimonialList from "../pages/admin/testimonials/TestimonialList";
import TestimonialForm from "../pages/admin/testimonials/TestimonialForm";

import MilestoneList from "../pages/admin/milestones/MilestoneList";
import MilestoneForm from "../pages/admin/milestones/MilestoneForm";

import TeamList from "../pages/admin/team/TeamList";
import TeamForm from "../pages/admin/team/TeamForm";

import CompanySettings from "../pages/admin/company/CompanySettings";

import ProtectedRoute from "./ProtectedRoute";
import AdminLayout from "../components/layout/AdminLayout";

const AppRoutes = () => {

    return (
        <Routes>

            {/* Public Website */}

            <Route element={<WebsiteLayout />}>

                <Route path="/" element={<Home />} />

                <Route path="/about" element={<About />} />

                <Route path="/projects" element={<Projects />} />

                <Route
                    path="/projects/:id"
                    element={<ProjectDetails />}
                />

                <Route path="/contact" element={<Contact />} />

            </Route>

            {/* Admin Login */}

            <Route path="/admin/login" element={<Login />} />

            {/* Protected Admin Routes */}

            <Route element={<ProtectedRoute />}>

                <Route path="/admin" element={<AdminLayout />}>

                    <Route path="dashboard" element={<Dashboard />} />

                    <Route path="projects" element={<ProjectList />} />

                    <Route path="projects/add" element={<ProjectForm />} />

                    <Route path="projects/edit/:id" element={<ProjectForm />} />

                    <Route path="enquiries" element={<EnquiryList />} />

                    <Route path="enquiries/:id" element={<EnquiryDetails />} />

                    <Route path="testimonials" element={<TestimonialList />} />

                    <Route path="testimonials/add" element={<TestimonialForm />} />

                    <Route path="testimonials/edit/:id" element={<TestimonialForm />} />

                    <Route path="milestones" element={<MilestoneList />} />

                    <Route path="milestones/add" element={<MilestoneForm />} />

                    <Route path="milestones/edit/:id" element={<MilestoneForm />} />

                    <Route path="team" element={<TeamList />} />

                    <Route path="team/add" element={<TeamForm />} />

                    <Route path="team/edit/:id" element={<TeamForm />} />

                    <Route path="company" element={<CompanySettings />} />

                </Route>

            </Route>

        </Routes>
    );
};

export default AppRoutes;