
import {
    createContext,
    useContext,
    useEffect,
    useState
} from "react";

import { useQuery } from "@tanstack/react-query";

import {
    loginAdmin,
    logoutAdmin,
    getAdminProfile
} from "../api/authApi";

const AuthContext = createContext();

export const AuthProvider = ({ children }) => {
    const [admin, setAdmin] = useState(null);

    const { data, isLoading, refetch } = useQuery({
        queryKey: ["auth"],
        queryFn: getAdminProfile,
        retry: false
    });

    useEffect(() => {
        if (data?.admin) {
            setAdmin(data.admin);
        }
    }, [data]);

    const login = async (credentials) => {
        const response = await loginAdmin(credentials);

        setAdmin(response.admin);

        await refetch();

        return response;
    };

    const logout = async () => {
        await logoutAdmin();

        setAdmin(null);
    };

    return (
        <AuthContext.Provider
            value={{
                admin,
                isLoading,
                isAuthenticated: !!admin,
                login,
                logout
            }}
        >
            {children}
        </AuthContext.Provider>
    );
};

export const useAuthContext = () => {
    return useContext(AuthContext);
};
