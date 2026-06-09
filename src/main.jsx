import { createRoot } from "react-dom/client";
import "./index.css";
import 'sweetalert2/dist/sweetalert2.js'
import { BrowserRouter, Route, Routes } from "react-router";
import App from "./App.jsx";
import Home from "./pages/home/Home.jsx";
import ErrorPage from "./components/ErrorPage.jsx";
import Pricing from "./pages/home/Pricing.jsx";
import Service from "./pages/home/Service.jsx";
import Blogs from "./pages/home/blogs/Blogs.jsx";
import AppDevelopment from "./components/AppDevelopment.jsx";
import WebDesign from "./components/WebDesign.jsx";
import UIUXDesign from "./components/UIUXDesign.jsx";
import DigitalMarketing from "./components/DigitalMarketing.jsx";
import Register from "./components/Register.jsx";
import Login from "./components/Login.jsx";
import AuthProvider from "./context/AuthContext.jsx";
import PrivateRoute from "./routes/PrivateRoute.jsx";
import Dashboard from "./pages/dashboard/Dashboard.jsx";

createRoot(document.getElementById("root")).render(
  <AuthProvider>
    <BrowserRouter>
      <Routes>
        {/* main layout */}
        <Route element={<App />}>
          <Route path="/" element={<Home />} />
          <Route path="pricing" element={<Pricing />} />
          <Route path="services" element={<Service />} />
          <Route path="blogs" element={<Blogs />} />
          <Route path="webdesign" element={<WebDesign />} />
          <Route path="appdevelopment" element={<AppDevelopment />} />
          <Route path="uiuxdesign" element={<UIUXDesign />} />
          <Route path="digitalmarketing" element={<DigitalMarketing />} />

          {/* error layout */}
          <Route path="*" element={<ErrorPage />} />
        </Route>
        {/* Authentication */}
        <Route path="/register" element={<Register />} />
        <Route path="/login" element={<Login />} />

        <Route path="/dashboard" element={<PrivateRoute><Dashboard/></PrivateRoute>} />
      </Routes>
    </BrowserRouter>
  </AuthProvider>,
);
