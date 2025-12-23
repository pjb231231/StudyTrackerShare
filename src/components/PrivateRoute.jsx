import { Navigate } from "react-router-dom";

function PrivateRoute({ children }) {
    const loginUser = localStorage.getItem("loginUser");

    if (!loginUser) {
        return <Navigate to="/login" replace />;
    }

    return children;
}

export default PrivateRoute;