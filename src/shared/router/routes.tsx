import { lazy, Suspense } from "react";
import { Navigate } from "react-router-dom";
import { LoginPage, RegisterPage } from "@/features/auth";

const SeleccionadosPage = lazy(() => import("mfe1/SeleccionadosPage"));

export const routes = [
  {
    path: "/",
    element: <Navigate to="/login" replace />,
  },
  {
    path: "/login",
    element: <LoginPage />,
  },
  {
    path: "/register",
    element: <RegisterPage />,
  },
  {
    path: "/seleccionados",
    element: (
      <Suspense fallback={<div>Cargando...</div>}>
        <SeleccionadosPage />
      </Suspense>
    ),
  },
];
