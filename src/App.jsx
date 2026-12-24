import { createBrowserRouter, RouterProvider, Navigate } from "react-router-dom";
import Users from "./pages/admin/users";
const router = createBrowserRouter([
    {
        path: "/",
        element: <Navigate to="/admin/users" replace />
    },
    {
        path: "/admin/users",
        element: <Users />
    }
]);
function App() {
    return <RouterProvider router={router} />;
}
export default App;