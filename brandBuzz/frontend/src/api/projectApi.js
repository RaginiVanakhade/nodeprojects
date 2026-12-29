
import axiosInstance from "./axiosInstance";

// Public Projects
export const getProjects = async () => {
    const response = await axiosInstance.get("/projects");
    return response.data;
};

// Single Project
export const getProjectById = async (id) => {
    const response = await axiosInstance.get(`/projects/${id}`);
    return response.data;
};

// Admin Projects
export const getAdminProjects = async () => {
    const response = await axiosInstance.get("/projects/admin/all");
    return response.data;
};

// Create Project
export const createProject = async (data) => {
    const response = await axiosInstance.post("/projects", data);
    return response.data;
};

// Update Project
export const updateProject = async ({ id, data }) => {
    const response = await axiosInstance.put(`/projects/${id}`, data);
    return response.data;
};

// Delete Project
export const deleteProject = async (id) => {
    const response = await axiosInstance.delete(`/projects/${id}`);
    return response.data;
};

// Update Project Status
export const updateProjectStatus = async ({ id, status }) => {
    const response = await axiosInstance.patch(
        `/projects/${id}/status`,
        { status }
    );

    return response.data;
};

// Publish / Unpublish
export const updateProjectPublish = async ({ id, isPublished }) => {
    const response = await axiosInstance.patch(
        `/projects/${id}/publish`,
        { isPublished }
    );

    return response.data;
};

// Upload Images
export const uploadProjectImages = async ({ id, images }) => {
    const formData = new FormData();

    images.forEach((file) => {
        formData.append("images", file);
    });

    const response = await axiosInstance.post(
        `/projects/${id}/images`,
        formData,
        {
            headers: { "Content-Type": "multipart/form-data" }
        }
    );

    return response.data;
};

// Delete Image
export const deleteProjectImage = async ({ id, imageId }) => {
    const response = await axiosInstance.delete(
        `/projects/${id}/images/${imageId}`
    );

    return response.data;
};
