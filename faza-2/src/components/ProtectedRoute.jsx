import { Navigate } from 'react-router';
import { getToken } from '../utils/token.js';
export const ProtectedRoute = ({ children }) => {
    const token = getToken();
    if (!token) {
        return <Navigate to="/admin/login" replace/>;
    }
    return children;
};