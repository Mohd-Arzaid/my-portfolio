import { createBrowserRouter, RouterProvider } from "react-router-dom";
import Layout from "./mainLayout/Layout";
import About from "./components/About";
import Contact from "./components/Contact";
import ProjectDetail from "./components/ProjectDetail";

function App() {
  const appRouter = createBrowserRouter([
    {
      path: "/",
      element: <Layout />,
    },
    {
      path: "/about",
      element: <About />,
    },
    {
      path: "/contact",
      element: <Contact />,
    },
    {
      path: "project/:slug",
      element: <ProjectDetail />,
    },
  ]);

  return (
    <div>
      <RouterProvider router={appRouter}></RouterProvider>
    </div>
  );
}

export default App;
