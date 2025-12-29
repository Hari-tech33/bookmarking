import { createBrowserRouter } from "react-router-dom";
import Home from "./components/Home";
import Signup from "./components/auth/Signup";
import Login from "./components/auth/Login";
import Bookmarks from "./components/Bookmarks"

const router = createBrowserRouter([
    { path: '/', element: <Home/> },
    { path: '/signup', element:<Signup/>},
    {path: '/login', element:<Login/>},
    {path: '/bookmarks', element:<Bookmarks/>},
]);

export default router;