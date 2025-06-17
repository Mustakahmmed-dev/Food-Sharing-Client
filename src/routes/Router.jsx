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
import SingleFoodDetails from "../pages/SingleFoodDetails";
import MyFoodRequests from "../pages/MyFoodRequests";
import UserProfile from "../components/UserProfile";
import ManageMyFoods from "../pages/ManageMyFoods";
import UpdateFoodCard from "../components/UpdateFoodCard";

const serverLink = import.meta.env.VITE_ServerLink;

export const Router = createBrowserRouter([
    {
        path: "/",
        Component: RootLayout,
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
                path: "my-profile",
                element: <PrivateRoute>
                    <UserProfile />
                </PrivateRoute>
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
            },
            {
                path: "food-details/:id",
                loader: () => fetch(`${serverLink}/posts`),
                element: <PrivateRoute>
                    <SingleFoodDetails></SingleFoodDetails>
                </PrivateRoute>
            },
            {
                path: "my-requests",
                loader: () => fetch(`${serverLink}/requests`),
                element: <PrivateRoute>
                    <MyFoodRequests></MyFoodRequests>
                </PrivateRoute>
            },
            {
                path: "manage-foods",
                loader: () => fetch(`${serverLink}/posts`),
                element: <PrivateRoute>
                    <ManageMyFoods></ManageMyFoods>
                </PrivateRoute>
            },
            {
                path: "manage-foods/update/:id",
                loader: ({ params }) => fetch(`${serverLink}/posts/${params.id}`),
                element: <UpdateFoodCard></UpdateFoodCard>
            }
        ]
    }
])