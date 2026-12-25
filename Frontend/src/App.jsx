import { BrowserRouter, Navigate, Route, Routes } from "react-router-dom";
import BusinessesPage from "./pages/BusinessesPage";
import BusinessServicesPage from "./pages/BusinessServicesPage";

const App = () => {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Navigate to="/businesses" replace />} />
        <Route path="/businesses" element={<BusinessesPage />} />
        <Route
          path="/businesses/:businessId/services"
          element={<BusinessServicesPage />}
        />
      </Routes>
    </BrowserRouter>
  );
};

export default App;
