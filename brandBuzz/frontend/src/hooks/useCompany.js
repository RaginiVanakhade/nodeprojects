import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import { getCompany, updateCompany } from "../api/companyApi";

export const useCompany = () => {
    return useQuery({
        queryKey: ["company"],
        queryFn: getCompany
    });
};

export const useUpdateCompany = () => {
    const queryClient = useQueryClient();

    return useMutation({
        mutationFn: updateCompany,
        onSuccess: () => {
            queryClient.invalidateQueries({
                queryKey: ["company"]
            });
        }
    });
};