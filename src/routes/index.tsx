import { BrowserRouter, Routes, Route } from "react-router-dom";
import HomePage from "../pages/Home";

function RouteApp() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<HomePage />} />
      </Routes>
    </BrowserRouter>
  );
}

export default RouteApp;
