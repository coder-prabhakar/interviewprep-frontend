import { createBrowserRouter } from "react-router";
import { RouterProvider } from "react-router/dom";

import Home from "./pages/home";

const router = createBrowserRouter([
    {
        path: "/",
        children: [
            { index: true, Component: Home },
        ],
    },
]);

const App = () => <RouterProvider router={router} />;

export default App;