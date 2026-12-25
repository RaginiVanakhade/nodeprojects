import { Navigate, Outlet } from "react-router-dom";

import { useAuthContext } from "../context/AuthContext";

import Loader from "../components/common/Loader";

const ProtectedRoute = () => {

    const { isAuthenticated, isLoading } = useAuthContext();

    if (isLoading) {
        return <Loader />;
    }

    if (!isAuthenticated) {
        return <Navigate to="/admin/login" replace />;
    }

    return <Outlet />;
};

export default ProtectedRoute;