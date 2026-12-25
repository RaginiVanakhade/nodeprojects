import axiosInstance from "./axiosInstance";

export const getTestimonials = async () => {
    const response = await axiosInstance.get("/testimonials");
    return response.data;
};

export const getAdminTestimonials = async () => {
    const response = await axiosInstance.get("/testimonials/admin/all");
    return response.data;
};

export const createTestimonial = async (data) => {
    const response = await axiosInstance.post("/testimonials", data);
    return response.data;
};

export const updateTestimonial = async ({ id, data }) => {
    const response = await axiosInstance.put(`/testimonials/${id}`, data);
    return response.data;
};

export const deleteTestimonial = async (id) => {
    const response = await axiosInstance.delete(`/testimonials/${id}`);
    return response.data;
};

export const updateTestimonialStatus = async ({ id, isPublished }) => {
    const response = await axiosInstance.patch(
        `/testimonials/${id}/status`,
        { isPublished }
    );

    return response.data;
};