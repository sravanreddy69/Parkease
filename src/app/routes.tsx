import { createBrowserRouter } from "react-router";
import { RootLayout } from "./components/layouts/RootLayout";
import { LandingPage } from "./components/pages/LandingPage";
import { SearchResults } from "./components/pages/SearchResults";
import { ParkingDetails } from "./components/pages/ParkingDetails";
import { BookingPage } from "./components/pages/BookingPage";
import { PaymentPage } from "./components/pages/PaymentPage";
import { UserDashboard } from "./components/pages/UserDashboard";
import { AdminDashboard } from "./components/pages/AdminDashboard";
import { LoginPage } from "./components/pages/LoginPage";
import { SignupPage } from "./components/pages/SignupPage";

export const router = createBrowserRouter([
  {
    path: "/",
    Component: RootLayout,
    children: [
      { index: true, Component: LandingPage },
      { path: "search", Component: SearchResults },
      { path: "parking/:id", Component: ParkingDetails },
      { path: "booking", Component: BookingPage },
      { path: "payment", Component: PaymentPage },
      { path: "dashboard", Component: UserDashboard },
      { path: "admin", Component: AdminDashboard },
      { path: "login", Component: LoginPage },
      { path: "signup", Component: SignupPage },
    ],
  },
]);
