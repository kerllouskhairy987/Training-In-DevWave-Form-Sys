import { createBrowserRouter } from "react-router-dom";
import App from "./App";
import About from "./pages/About";
import RootLayout from "./layout/RootLayout";
import PageNotFound from "./pages/PageNotFound";
import Form from "./pages/Form";


export const router = createBrowserRouter([
    {
        path: "/",
        Component: RootLayout,
        children: [
            { index: true, Component: App },
            { path: "about", Component: About },
            { path: "form", Component: Form },
        ],
    },
    {
        path: "*",
        Component: PageNotFound
    }
]);
