import { createBrowserRouter } from "react-router";
import { RootLayout } from "./components/layouts/RootLayout";
import { HomePage } from "./pages/HomePage";
import { CoursesPage } from "./pages/CoursesPage";
import { CourseDetailPage } from "./pages/CourseDetailPage";
import { ProjectDetailPage } from "./pages/ProjectDetailPage";
import { PortfolioPage } from "./pages/PortfolioPage";
import { PortfolioDetailPage } from "./pages/PortfolioDetailPage";
import { ProgramProfilePage } from "./pages/ProgramProfilePage";
import { LecturerDetailPage } from "./pages/LecturerDetailPage";
import { InfoPage } from "./pages/InfoPage";
import { LoginPage } from "./pages/LoginPage";
import { StudentDashboardLayout } from "./components/layouts/StudentDashboardLayout";
import { StudentDashboard } from "./pages/student/StudentDashboard";
import { StudentCourses } from "./pages/student/StudentCourses";
import { StudentPortfolio } from "./pages/student/StudentPortfolio";
import { StudentAchievements } from "./pages/student/StudentAchievements";
import { StudentThesis } from "./pages/student/StudentThesis";
import { LecturerDashboardLayout } from "./components/layouts/LecturerDashboardLayout";
import { LecturerDashboard } from "./pages/lecturer/LecturerDashboard";
import { LecturerCourses } from "./pages/lecturer/LecturerCourses";
import { LecturerThesisReview } from "./pages/lecturer/LecturerThesisReview";
import { LecturerProfile } from "./pages/lecturer/LecturerProfile";
import { AdminDashboardLayout } from "./components/layouts/AdminDashboardLayout";
import { AdminDashboard } from "./pages/admin/AdminDashboard";
import { AdminInfoManagement } from "./pages/admin/AdminInfoManagement";
import { AdminCourseManagement } from "./pages/admin/AdminCourseManagement";
import { AdminPortfolioReview } from "./pages/admin/AdminPortfolioReview";
import { SuperAdminDashboardLayout } from "./components/layouts/SuperAdminDashboardLayout";
import { SuperAdminDashboard } from "./pages/superadmin/SuperAdminDashboard";
import { SuperAdminUserManagement } from "./pages/superadmin/SuperAdminUserManagement";
import { SuperAdminHomepageManagement } from "./pages/superadmin/SuperAdminHomepageManagement";
import { ProtectedRoute } from "./components/ProtectedRoute";
import { AppContent } from "./AppContent";
import { NotFound } from "./pages/NotFound";
import { RecentActivity } from "./pages/admin/AdminRecentActivity";

export const router = createBrowserRouter([
  {
    path: "/",
    Component: AppContent,
    children: [
      {
        path: "/",
        Component: RootLayout,
        children: [
          { index: true, Component: HomePage },
          { path: "courses", Component: CoursesPage },
          { path: "courses/:id", Component: CourseDetailPage },
          { path: "projects/:id", Component: ProjectDetailPage },
          { path: "portfolio", Component: PortfolioPage },
          { path: "portfolio/:id", Component: PortfolioDetailPage },
          { path: "program-profile", Component: ProgramProfilePage },
          { path: "lecturers/:id", Component: LecturerDetailPage },
          { path: "info", Component: InfoPage },
        ],
      },
      {
        path: "login",
        Component: LoginPage,
      },
      {
        path: "student",
        element: (
          <ProtectedRoute>
            <StudentDashboardLayout />
          </ProtectedRoute>
        ),
        children: [
          { path: "dashboard", Component: StudentDashboard },
          { path: "courses", Component: StudentCourses },
          { path: "portfolio", Component: StudentPortfolio },
          { path: "achievements", Component: StudentAchievements },
          { path: "thesis", Component: StudentThesis },
        ],
      },
      {
        path: "lecturer",
        element: (
          <ProtectedRoute>
            <LecturerDashboardLayout />
          </ProtectedRoute>
        ),
        children: [
          { path: "dashboard", Component: LecturerDashboard },
          { path: "courses", Component: LecturerCourses },
          { path: "thesis-review", Component: LecturerThesisReview },
          { path: "profile", Component: LecturerProfile },
        ],
      },
      {
        path: "admin",
        element: (
          <ProtectedRoute>
            <AdminDashboardLayout />
          </ProtectedRoute>
        ),
        children: [
          { path: "dashboard", Component: AdminDashboard },
          { path: "info-management", Component: AdminInfoManagement },
          { path: "course-management", Component: AdminCourseManagement },
          { path: "portfolio-review", Component: AdminPortfolioReview },
          { path: "recent-activity", Component: RecentActivity },
        ],
      },
      {
        path: "superadmin",
        element: (
          <ProtectedRoute>
            <SuperAdminDashboardLayout />
          </ProtectedRoute>
        ),
        children: [
          { path: "dashboard", Component: SuperAdminDashboard },
          { path: "user-management", Component: SuperAdminUserManagement },
          { path: "homepage-management", Component: SuperAdminHomepageManagement },
        ],
      },
      {
        path: "*",
        Component: NotFound,
      },
    ],
  },
]);