import { createBrowserRouter, RouterProvider } from "react-router-dom";
import { Home } from "./views/Home";
import { Layout } from "./components/Layout";
import { Signup } from "./views/Signup";
import { Login } from "./views/Login";
import { Dashboard } from "./views/Dashboard";
import { Profile } from "./views/Profile";
const router = createBrowserRouter([
  {
    path: "/",
    element: <Layout />,
    errorElement: (
      <div >
        <h1>404 - Page Not Found 👨🏻‍🔧👨🏻‍🔧</h1>
      </div>
    ),
    children: [
      {
        path: "/",
        element: <Home />,
      },
      {
        path: "login",
        element: <Login />,
      },
      {
        path: "signup",
        element: <Signup />,
      },
      {
        path: "dashboard",
        element: <Dashboard />,
      },
      {
        path: "profile",
        element: <Profile />,
      },
    ],
  },
]);
export function App() {
  return <RouterProvider router={router} />;
}
