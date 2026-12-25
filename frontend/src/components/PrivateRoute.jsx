import { useEffect,useState } from "react";
import { Navigate } from "react-router-dom";
import api from "../api";

const PrivateRoute = ({ children }) => {

  const [isLogin, setIsLogin] = useState(null);

  useEffect(() => {
    api
      .get("/auth/me")
      .then(() => {
        setIsLogin(true);
      })
      .catch(() => {
        setIsLogin(false);
      });
  }, []);

  if (isLogin == null) {
    return (
      <div>
        <p>Loading</p>
      </div>
    );
  }

  if (!isLogin) {
    return <Navigate to='/login' />;
  }

  return children;

};

export default PrivateRoute;