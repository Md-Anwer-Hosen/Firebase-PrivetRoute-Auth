import React from "react";
import ReactDOM from "react-dom/client";
import { createBrowserRouter } from "react-router";
import Root from "../pages/Root/Root";
import Login from "../components/Login/Login";
import Register from "../components/Register/Register";
import Order from "../pages/Orders/Order";
import Profile from "../pages/Profile/Profile";
import PrivetRoutes from "./PrivetRoutes";
import Home from "../pages/Home/Home";

const router = createBrowserRouter([
  {
    path: "/",
    element: <Root />,
    children: [
      {
        path: "home",
        index: true,
        element: <Home />,
      },
      {
        path: "register",
        element: <Register />,
      },
      {
        path: "login",
        element: <Login />,
      },
      {
        path: "order",
        element: (
          <PrivetRoutes>
            <Order />
          </PrivetRoutes>
        ),
      },
      {
        path: "profile",
        element: (
          <PrivetRoutes>
            {" "}
            <Profile />{" "}
          </PrivetRoutes>
        ),
      },
    ],
  },
]);

export default router;
