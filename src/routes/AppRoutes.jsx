import { Routes, Route } from "react-router-dom";

// Layouts
import PublicLayout from "../layouts/PublicLayout";
import TrainerLayout from "../layouts/TrainerLayout";

// Pages Public
import Home from "../pages/public/Home";
import Trainer from "../pages/public/Trainers";
import Login from "../pages/public/Login";
import Register from "../pages/public/Register";

// Pages Trainer
import TrainerDashboard from "../pages/trainer/Dashboard";
import TrainerBooker from "../pages/trainer/BookerList";
import TrainerProfile from "../pages/trainer/TrainerProfile";   
import ManageSession from "../pages/trainer/ManageSession";


export default function AppRoutes() {
  return (
    <Routes>
        {/* ROUTES PUBLIC */}
      <Route element={<PublicLayout />}>
        <Route path="/" element={<Home />} />
        <Route path="/trainer" element={<Trainer />} />
        <Route path="/login" element={<Login />} />
        <Route path="/register" element={<Register />} />
      </Route>

      {/* ROUTES TRAINER */}
      <Route element={<TrainerLayout />}>
        <Route path="/trainer/dashboard" element={<TrainerDashboard />} />
        <Route path="/trainer/bookerlist" element={<TrainerBooker />} />
        <Route path="/trainer/profile" element={<TrainerProfile />} />
        <Route path="/trainer/managesession" element={<ManageSession />} />
      </Route>
  </Routes>
  );
}