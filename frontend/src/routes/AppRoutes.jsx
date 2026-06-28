import { BrowserRouter, Routes, Route } from "react-router-dom";

import Login from "../pages/auth/Login";

import AdminLayout from "../layouts/AdminLayout";
import EmployeeLayout from "../layouts/EmployeeLayout";

import AdminRoute from "./AdminRoute";
import EmployeeRoute from "./EmployeeRoute";
import QrDisplay from "../pages/qr/QrDisplay";

// Admin
import AdminDashboard from "../pages/admin/Dashboard";
import Employees from "../pages/admin/Employees";
import AdminLeaves from "../pages/admin/Leaves";
import Reports from "../pages/admin/Reports";
import Settings from "../pages/admin/Settings";
import AdminAbsences from "../pages/admin/AdminAbsences";


// Employee
import EmployeeDashboard from "../pages/employee/Dashboard";
import Attendance from "../pages/employee/Attendance";
import History from "../pages/employee/History";
import EmployeeLeaves from "../pages/employee/Leaves";
import Absences from "../pages/employee/Absences";

function AppRoutes() {
  return (
    <BrowserRouter>
      <Routes>

        <Route path="/" element={<Login />} />
        <Route path="/login" element={<Login />} />
        <Route path="/qr-display" element={<QrDisplay />} />
        <Route
          path="/admin"
          element={
            <AdminRoute>
              <AdminLayout />
            </AdminRoute>
          }
        >
          <Route index element={<AdminDashboard />} />
          <Route path="employees" element={<Employees />} />
          <Route path="leaves" element={<AdminLeaves />} />
          <Route path="reports" element={<Reports />} />
          <Route path="settings" element={<Settings />} />
          <Route path="/admin/absences" element={<AdminAbsences />}
/>
        </Route>

        <Route
          path="/employee"
          element={
            <EmployeeRoute>
              <EmployeeLayout />
            </EmployeeRoute>
          }
        >
          <Route index element={<EmployeeDashboard />} />
          <Route path="attendance" element={<Attendance />} />
          <Route path="history" element={<History />} />
          <Route path="leaves" element={<EmployeeLeaves />} />
          <Route path="absences"element={<Absences />}/>
        </Route>

      </Routes>
    </BrowserRouter>
  );
}

export default AppRoutes;