
import axiosInstance from "./axiosInstance";

export const loginAdmin = async (data) => {
    const response = await axiosInstance.post(
        "/auth/login",
        data
    );

    return response.data;
};

export const getAdminProfile = async () => {
    const response = await axiosInstance.get(
        "/auth/profile"
    );

    return response.data;
};

export const logoutAdmin = async () => {
    const response = await axiosInstance.post(
        "/auth/logout"
    );

    return response.data;
};
