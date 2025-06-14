import { createBrowserRouter } from "react-router";
import RootLayout from "../layouts/RootLayout";
import Home from "../pages/Home";
import Login from "../pages/Login";
import Register from "../pages/Register";
import ErrorPage from "../pages/ErrorPage";
import AddFood from "../pages/AddFood";
import AvailableFoods from "../pages/AvailableFoods";
import PrivateRoute from "./PrivateRoute";
import Loader from "../components/Loader";

export const Router = createBrowserRouter([
    {
        path: "/",
        Component: RootLayout,
        hydrateFallbackElement: <Loader></Loader>,
        errorElement: <ErrorPage></ErrorPage>,
        children: [
            {
                index: true,
                Component: Home
            },
            {
                path: "register",
                Component: Register
            },
            {
                path: "login",
                Component: Login
            },
            {
                path: "add-food",
                element: <PrivateRoute>
                    <AddFood />
                </PrivateRoute>
            },
            {
                path: "available-foods",
                element: <PrivateRoute>
                    <AvailableFoods />
                </PrivateRoute>
            }
        ]
    }
])