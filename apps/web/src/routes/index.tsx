import { MainLayout } from "@/layouts/MainLayout";
import { Route, Routes } from "react-router";
import { Paths } from "./paths";
import { HomePage } from "@/pages/home";
import { ProjectsPage } from "@/pages/projects";
import { ProjectsDetailPage } from "@/pages/projects/project-detail";
import { AboutPage } from "@/pages/about";
import { ContactPage } from "@/pages/contact";
import { ExperiencesDetailPage } from "@/pages/experiences/experience-detail";
import { LoginPage } from "@/pages/auth/login";
import { AuthLayout } from "@/layouts/AuthLayout";
import { RegisterPage } from "@/pages/auth/register";
import { NotFoundPage } from "@/pages/NotFoundPage";
import { EducationDetailPage } from "@/pages/education/education-detail";
import { EducationExperiencePage } from "@/pages/education/education-detail/EducationExperiencePage";

export const RoutesPath = () => {
  return (
    <Routes>
      <Route element={<MainLayout />}>
        <Route path={Paths.HOME} element={<HomePage />} />
        <Route path={Paths.PROJECTS} element={<ProjectsPage />} />
        <Route
          path={Paths.PROJECTS_DETAIL_ROUTE}
          element={<ProjectsDetailPage />}
        />
        <Route path={Paths.ABOUT} element={<AboutPage />} />
        <Route
          path={Paths.WORK_EXPERIENCE_ROUTE}
          element={<ExperiencesDetailPage />}
        />
        <Route path={Paths.EDUCATION_ROUTE} element={<EducationDetailPage />} />
        <Route
          path={Paths.ORGANIZATION_ROUTE}
          element={<EducationExperiencePage type="organization" />}
        />
        <Route
          path={Paths.VOLUNTEER_ROUTE}
          element={<EducationExperiencePage type="volunteer" />}
        />
        <Route path={Paths.CONTACT} element={<ContactPage />} />
      </Route>
      <Route element={<AuthLayout />}>
        <Route path={Paths.LOGIN} element={<LoginPage />} />
        <Route path={Paths.REGISTER} element={<RegisterPage />} />
      </Route>
      <Route path="*" element={<NotFoundPage />} />
    </Routes>
  );
};
