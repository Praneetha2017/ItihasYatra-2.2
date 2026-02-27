import { Routes, Route } from "react-router-dom";

/* Landing & Auth */
import Landing from "../landing/Landing";
import AuthPage from "../auth/AuthPage";

/* User */
import UserLayout from "../user/UserLayout";
import Home from "../user/Home";
import Explore from "../user/Explore";
import StateExplore from "../user/StateExplore";
import TourGuide from "../user/TourGuide";
import WomenSafety from "../user/WomenSafety";
import About from "../user/About";
import Contact from "../user/Contact";
import Profile from "../user/Profile";

/* Admin */
import AdminLayout from "../admin/AdminLayout";
import Admins from "../admin/Admins";
import Analysis from "../admin/Analysis";
import ExploreAdmin from "../admin/ExploreAdmin";
import ContactAdmin from "../admin/ContactAdmin";
import GuideRequests from "../admin/GuideRequests";
import ProfileAdmin from "../admin/ProfileAdmin";
import WomenSafetyAdmin from "../admin/WomenSafetyAdmin";

export default function AppRouter() {
  return (
    <Routes>

      {/* ================= LANDING ================= */}
      <Route path="/" element={<Landing />} />

      {/* ================= AUTH ================= */}
      <Route path="/auth" element={<AuthPage />} />

      {/* ================= USER ================= */}
      <Route path="/user" element={<UserLayout />}>

        {/* Default */}
        <Route index element={<Home />} />
        <Route path="home" element={<Home />} />

        {/* Explore Main (select state) */}
        <Route path="explore" element={<Explore />} />

        {/* Domain List Mode */}
        <Route
          path="explore/:state/:domain"
          element={<StateExplore />}
        />

        {/* Details Mode */}
        <Route
          path="explore/:state/:domain/:index"
          element={<StateExplore />}
        />

        {/* Other Pages */}
        <Route path="tour-guide" element={<TourGuide />} />
        <Route path="women-safety" element={<WomenSafety />} />
        <Route path="about" element={<About />} />
        <Route path="contact" element={<Contact />} />
        <Route path="profile" element={<Profile />} />

      </Route>

      {/* ================= ADMIN ================= */}
      <Route path="/admin" element={<AdminLayout />}>

        <Route index element={<Admins />} />
        <Route path="analysis" element={<Analysis />} />
        <Route path="explore" element={<ExploreAdmin />} />
        <Route path="contact" element={<ContactAdmin />} />
        <Route path="guides" element={<GuideRequests />} />
        <Route path="women-safety" element={<WomenSafetyAdmin />} />
        <Route path="profile" element={<ProfileAdmin />} />

      </Route>

    </Routes>
  );
}