import axiosInstance from "./axiosInstance";

export const getTeam = async () => {
    const response = await axiosInstance.get("/team");
    return response.data;
};

export const getAdminTeam = async () => {
    const response = await axiosInstance.get("/team/admin/all");
    return response.data;
};

export const createTeam = async (data) => {
    const response = await axiosInstance.post("/team", data);
    return response.data;
};

export const updateTeam = async ({ id, data }) => {
    const response = await axiosInstance.put(`/team/${id}`, data);
    return response.data;
};

export const deleteTeam = async (id) => {
    const response = await axiosInstance.delete(`/team/${id}`);
    return response.data;
};

export const updateTeamPublish = async ({ id, isPublished }) => {
    const response = await axiosInstance.patch(
        `/team/${id}/publish`,
        { isPublished }
    );

    return response.data;
};