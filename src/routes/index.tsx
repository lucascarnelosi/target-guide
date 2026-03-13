import { BrowserRouter, Navigate, Route, Routes } from "react-router-dom";
import { TargetSummary } from "../pages/TargetSummary";
import { DepartmentProcedures } from "../pages/DepartmentProcedures";

export function AppRoutes() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/target-summary" element={<TargetSummary />} />
        <Route path="departamento/:name" element={<DepartmentProcedures />} />

        <Route
          path="*"
          element={<Navigate to="/target-summary" replace />}
        />
      </Routes>
    </BrowserRouter>
  )
}