import AuthLayout from "@/components/auth/AuthLayout";
import HomePage from "@/pages/Home";
import Login from "@/pages/Login/Login";
import { BrowserRouter, Routes, Route } from "react-router-dom";

function RouteApp() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<HomePage />} />
        <Route element={<AuthLayout />}>
          <Route path="/login" element={<Login />} />
        </Route>
      </Routes>
    </BrowserRouter>
  );
}

export default RouteApp;
