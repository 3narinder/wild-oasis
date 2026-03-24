import styled from "styled-components";
import { useCurrentUser } from "../features/authentication/useCurrentUser";
import Spinner from "./Spinner";
import { Navigate } from "react-router-dom";

const FullPage = styled.div`
  height: 100vh;
  background-color: var(--color-grey-50);
  display: flex;
  align-items: center;
  justify-content: center;
`;

const ProtectForSuperAdmin = ({ children, allowedRoles }) => {
  const { isLoading, isAuthenticated, user } = useCurrentUser();

  // loading
  if (isLoading)
    return (
      <FullPage>
        <Spinner />
      </FullPage>
    );

  // not logged in
  if (!isAuthenticated) return <Navigate to="/login" replace />;

  // ❗ role check (FIXED)
  if (allowedRoles && !allowedRoles.includes(user?.role)) {
    return <Navigate to="/dashboard" replace />;
  }

  // ✅ allowed
  return children;
};

export default ProtectForSuperAdmin;
