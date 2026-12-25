import {
    useQuery,
    useMutation,
    useQueryClient
} from "@tanstack/react-query";

import {
    getTeam,
    getAdminTeam,
    createTeam,
    updateTeam,
    deleteTeam,
    updateTeamPublish
} from "../api/teamApi";

export const useTeam = () => {
    return useQuery({
        queryKey: ["team"],
        queryFn: getTeam
    });
};

export const useAdminTeam = () => {
    return useQuery({
        queryKey: ["adminTeam"],
        queryFn: getAdminTeam
    });
};

const useRefreshTeam = () => {
    const client = useQueryClient();

    return () => {
        client.invalidateQueries({ queryKey: ["team"] });
        client.invalidateQueries({ queryKey: ["adminTeam"] });
    };
};

export const useCreateTeam = () => {
    const refresh = useRefreshTeam();

    return useMutation({
        mutationFn: createTeam,
        onSuccess: refresh
    });
};

export const useUpdateTeam = () => {
    const refresh = useRefreshTeam();

    return useMutation({
        mutationFn: updateTeam,
        onSuccess: refresh
    });
};

export const useDeleteTeam = () => {
    const refresh = useRefreshTeam();

    return useMutation({
        mutationFn: deleteTeam,
        onSuccess: refresh
    });
};

export const usePublishTeam = () => {
    const refresh = useRefreshTeam();

    return useMutation({
        mutationFn: updateTeamPublish,
        onSuccess: refresh
    });
};