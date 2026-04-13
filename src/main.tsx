import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import "./index.css";
import { AuthProvider } from "./context/AuthProvider.tsx";
import { RouterProvider } from "react-router";
import { router } from "./routes.tsx";
import { ErrorBoundary } from "./ErrorBoundary.tsx";

createRoot(document.getElementById("root")!).render(
  <StrictMode>
    <ErrorBoundary fallback={<div>Error</div>}>
      <AuthProvider>

          <RouterProvider router={router} />

      </AuthProvider>
    </ErrorBoundary>
  </StrictMode>,
);
