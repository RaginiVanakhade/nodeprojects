import {
    useQuery,
    useMutation,
    useQueryClient
} from "@tanstack/react-query";

import {
    getTestimonials,
    getAdminTestimonials,
    createTestimonial,
    updateTestimonial,
    deleteTestimonial,
    updateTestimonialStatus
} from "../api/testimonialApi";

export const useTestimonials = () => {
    return useQuery({
        queryKey: ["testimonials"],
        queryFn: getTestimonials
    });
};

export const useAdminTestimonials = () => {
    return useQuery({
        queryKey: ["adminTestimonials"],
        queryFn: getAdminTestimonials
    });
};

export const useCreateTestimonial = () => {
    const client = useQueryClient();

    return useMutation({
        mutationFn: createTestimonial,
        onSuccess: () => {
            client.invalidateQueries({ queryKey: ["adminTestimonials"] });
            client.invalidateQueries({ queryKey: ["testimonials"] });
        }
    });
};

export const useUpdateTestimonial = () => {
    const client = useQueryClient();

    return useMutation({
        mutationFn: updateTestimonial,
        onSuccess: () => {
            client.invalidateQueries({ queryKey: ["adminTestimonials"] });
            client.invalidateQueries({ queryKey: ["testimonials"] });
        }
    });
};

export const useDeleteTestimonial = () => {
    const client = useQueryClient();

    return useMutation({
        mutationFn: deleteTestimonial,
        onSuccess: () => {
            client.invalidateQueries({ queryKey: ["adminTestimonials"] });
            client.invalidateQueries({ queryKey: ["testimonials"] });
        }
    });
};

export const usePublishTestimonial = () => {
    const client = useQueryClient();

    return useMutation({
        mutationFn: updateTestimonialStatus,
        onSuccess: () => {
            client.invalidateQueries({ queryKey: ["adminTestimonials"] });
            client.invalidateQueries({ queryKey: ["testimonials"] });
        }
    });
};