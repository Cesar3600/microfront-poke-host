import React from "react";
import { createBrowserRouter, RouterProvider } from "react-router-dom";
import { routes } from "@/shared/router";

const Router = createBrowserRouter(routes);

const App: React.FC = () => {
  return <RouterProvider router={Router} />;
};

export default App;
