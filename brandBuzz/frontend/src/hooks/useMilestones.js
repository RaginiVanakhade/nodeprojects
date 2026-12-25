import {
    useQuery,
    useMutation,
    useQueryClient
} from "@tanstack/react-query";

import {
    getMilestones,
    getAdminMilestones,
    createMilestone,
    updateMilestone,
    deleteMilestone,
    updateMilestonePublish
} from "../api/milestoneApi";

export const useMilestones = () => {
    return useQuery({
        queryKey: ["milestones"],
        queryFn: getMilestones
    });
};

export const useAdminMilestones = () => {
    return useQuery({
        queryKey: ["adminMilestones"],
        queryFn: getAdminMilestones
    });
};

const useRefreshMilestones = () => {
    const client = useQueryClient();

    return () => {
        client.invalidateQueries({ queryKey: ["milestones"] });
        client.invalidateQueries({ queryKey: ["adminMilestones"] });
    };
};

export const useCreateMilestone = () => {
    const refresh = useRefreshMilestones();

    return useMutation({
        mutationFn: createMilestone,
        onSuccess: refresh
    });
};

export const useUpdateMilestone = () => {
    const refresh = useRefreshMilestones();

    return useMutation({
        mutationFn: updateMilestone,
        onSuccess: refresh
    });
};

export const useDeleteMilestone = () => {
    const refresh = useRefreshMilestones();

    return useMutation({
        mutationFn: deleteMilestone,
        onSuccess: refresh
    });
};

export const usePublishMilestone = () => {
    const refresh = useRefreshMilestones();

    return useMutation({
        mutationFn: updateMilestonePublish,
        onSuccess: refresh
    });
};