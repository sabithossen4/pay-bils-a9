import { createBrowserRouter } from "react-router";
import HomeLayout from "../layout/HomeLayout";
import Home from "../pages/Home";
import Bills from "../pages/Bills";
import Profile from "../pages/Profile";
import Login from "../pages/Login";
import Register from "../pages/Register";
import SingleBills from "../pages/SingleBills";
import PrivateRoute from "../provider/PrivateRoute";
import Loading from "../pages/loading";
import ErrorPage from "../pages/ErrorPage";

export const router = createBrowserRouter([
  {
    path: "/",
    Component: HomeLayout,
    errorElement: <ErrorPage></ErrorPage>,
    children: [
      { path: "/", Component: Home},
      { path: "/bills", element 
               : <PrivateRoute>
                  <Bills></Bills>
               </PrivateRoute> 
      } ,
      { path: "/profile", element 
               : <PrivateRoute>
                  <Profile></Profile>
               </PrivateRoute> 
      } ,
     
      { path: "/bills/:id", Component: SingleBills,
              loader: () => fetch("/billsData.json"),
              hydrateFallbackElement: <Loading></Loading>,
      },     
      { path: "/login", Component: Login},
      { path: "/register", Component: Register},
    ],
  },
]);