import { useSelector } from "react-redux";
import { Navigate } from "react-router-dom";

const PrivateRoute = ({ children }) => {
    debugger
    const {token} = useSelector((state) => state.auth);

    if (!token) {
        return <Navigate to="/" />;
    }

    return children;
};

export default PrivateRoute;
