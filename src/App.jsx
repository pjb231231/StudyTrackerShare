import { Routes, Route, useLocation } from "react-router-dom";

import LoginPage from "./pages/LoginPage";
import RegisterPage from "./pages/RegisterPage";
import GoalListPage from "./pages/GoalListPage";
import GoalDetailPage from "./pages/GoalDetailPage";

import Header from "./components/Header";
import PrivateRoute from "./components/PrivateRoute";

function App() {
  const location = useLocation();

  const hideHeader =
    location.pathname === "/login" ||
    location.pathname === "/register" ||
    location.pathname === "/";

  return (
    <>
      {!hideHeader && <Header />}

      <Routes>
        <Route path="/" element={<LoginPage />} />
        <Route path="/login" element={<LoginPage />} />
        <Route path="/register" element={<RegisterPage />} />

        <Route
          path="/goals"
          element={
            <PrivateRoute>
              <GoalListPage />
            </PrivateRoute>
          }
        />

        <Route
          path="/goals/:id"
          element={
            <PrivateRoute>
              <GoalDetailPage />
            </PrivateRoute>
          }
        />
      </Routes>
    </>
  );
}

export default App;