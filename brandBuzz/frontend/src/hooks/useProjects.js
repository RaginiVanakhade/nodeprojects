import {
    useQuery,
    useMutation,
    useQueryClient
} from "@tanstack/react-query";

import {
    getProjects,
    getAdminProjects,
    getProjectById,
    createProject,
    updateProject,
    deleteProject,
    updateProjectStatus,
    uploadProjectImages,
    deleteProjectImage,
    updateProjectPublish
} from "../api/projectApi";

export const useProjects = () => {
    return useQuery({
        queryKey: ["projects"],
        queryFn: getProjects
    });
};

export const useAdminProjects = () => {
    return useQuery({
        queryKey: ["adminProjects"],
        queryFn: getAdminProjects
    });
};

export const useProjectDetails = (id) => {
    return useQuery({
        queryKey: ["project", id],
        queryFn: () => getProjectById(id),
        enabled: !!id
    });
};

export const useCreateProject = () => {
    const client = useQueryClient();

    return useMutation({
        mutationFn: createProject,
        onSuccess: () => {
            client.invalidateQueries({ queryKey: ["projects"] });
            client.invalidateQueries({ queryKey: ["adminProjects"] });
        }
    });
};

export const useUpdateProject = () => {
    const client = useQueryClient();

    return useMutation({
        mutationFn: updateProject,
        onSuccess: (_, variables) => {
            client.invalidateQueries({ queryKey: ["projects"] });
            client.invalidateQueries({ queryKey: ["adminProjects"] });
            client.invalidateQueries({
                queryKey: ["project", variables.id]
            });
        }
    });
};

export const useDeleteProject = () => {
    const client = useQueryClient();

    return useMutation({
        mutationFn: deleteProject,
        onSuccess: () => {
            client.invalidateQueries({ queryKey: ["projects"] });
            client.invalidateQueries({ queryKey: ["adminProjects"] });
        }
    });
};

export const usePublishProject = () => {
    const client = useQueryClient();

    return useMutation({
        mutationFn: updateProjectPublish,
        onSuccess: () => {
            client.invalidateQueries({ queryKey: ["projects"] });
            client.invalidateQueries({ queryKey: ["adminProjects"] });
        }
    });
};

export const useUpdateProjectStatus = () => {
    const client = useQueryClient();

    return useMutation({
        mutationFn: updateProjectStatus,
        onSuccess: () => {
            client.invalidateQueries({ queryKey: ["projects"] });
            client.invalidateQueries({ queryKey: ["adminProjects"] });
        }
    });
};

export const useUploadProjectImages = () => {
    const client = useQueryClient();

    return useMutation({
        mutationFn: uploadProjectImages,
        onSuccess: (_, variables) => {
            client.invalidateQueries({ queryKey: ["projects"] });
            client.invalidateQueries({ queryKey: ["adminProjects"] });
            client.invalidateQueries({
                queryKey: ["project", variables.id]
            });
        }
    });
};

export const useDeleteProjectImage = () => {
    const client = useQueryClient();

    return useMutation({
        mutationFn: deleteProjectImage,
        onSuccess: () => {
            client.invalidateQueries({ queryKey: ["projects"] });
            client.invalidateQueries({ queryKey: ["adminProjects"] });
        }
    });
};