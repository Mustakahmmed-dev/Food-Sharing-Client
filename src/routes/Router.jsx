import { createBrowserRouter } from "react-router";
import RootLayout from "../layouts/RootLayout";

export const Router = createBrowserRouter([
    {
        path: "/",
        Component: RootLayout,
        children: [
            {
                index: true,
                element: <div>From home route</div>
            }
        ]
    }
])