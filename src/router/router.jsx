import { createBrowserRouter } from "react-router";
import HomeLayout from "../layout/HomeLayout";
import Home from "../pages/Home";
import Bills from "../pages/Bills";
import Profile from "../pages/Profile";
import Login from "../pages/Login";
import Register from "../pages/Register";
import SingleBills from "../pages/SingleBills";

export const router = createBrowserRouter([
  {
    path: "/",
    Component: HomeLayout,
    children: [
      { path: "/", Component: Home},
      { path: "/bills", Component: Bills},
      { path: "/bills/:id", Component: SingleBills,
              loader: () => fetch("/billsData.json"),
      },
      { path: "/profile", Component: Profile},
      { path: "/login", Component: Login},
      { path: "/register", Component: Register},
    ],
  },
]);