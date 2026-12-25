import {
    useQuery,
    useMutation,
    useQueryClient
} from "@tanstack/react-query";

import {
    createEnquiry,
    getEnquiries,
    getEnquiryById,
    updateEnquiryStatus,
    deleteEnquiry
} from "../api/enquiryApi";

export const useCreateEnquiry = () => {
    return useMutation({
        mutationFn: createEnquiry
    });
};

export const useEnquiries = () => {
    return useQuery({
        queryKey: ["enquiries"],
        queryFn: getEnquiries
    });
};

export const useEnquiryDetails = (id) => {
    return useQuery({
        queryKey: ["enquiry", id],
        queryFn: () => getEnquiryById(id),
        enabled: !!id
    });
};

export const useUpdateEnquiryStatus = () => {
    const client = useQueryClient();

    return useMutation({
        mutationFn: updateEnquiryStatus,
        onSuccess: (_, variables) => {
            client.invalidateQueries({ queryKey: ["enquiries"] });
            client.invalidateQueries({ queryKey: ["enquiry", variables.id] });
        }
    });
};

export const useDeleteEnquiry = () => {
    const client = useQueryClient();

    return useMutation({
        mutationFn: deleteEnquiry,
        onSuccess: () => {
            client.invalidateQueries({ queryKey: ["enquiries"] });
        }
    });
};