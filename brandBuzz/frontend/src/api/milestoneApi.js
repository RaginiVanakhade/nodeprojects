import axiosInstance from "./axiosInstance";

export const getMilestones = async () => {
    const response = await axiosInstance.get("/milestones");
    return response.data;
};

export const getAdminMilestones = async () => {
    const response = await axiosInstance.get("/milestones/admin/all");
    return response.data;
};

export const createMilestone = async (data) => {
    const response = await axiosInstance.post("/milestones", data);
    return response.data;
};

export const updateMilestone = async ({ id, data }) => {
    const response = await axiosInstance.put(`/milestones/${id}`, data);
    return response.data;
};

export const deleteMilestone = async (id) => {
    const response = await axiosInstance.delete(`/milestones/${id}`);
    return response.data;
};

export const updateMilestonePublish = async ({ id, isPublished }) => {
    const response = await axiosInstance.patch(
        `/milestones/${id}/publish`,
        { isPublished }
    );

    return response.data;
};