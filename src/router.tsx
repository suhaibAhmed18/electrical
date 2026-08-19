/**
 * Every route is lazy so the entry chunk stays small. Paths here MUST match
 * src/routes/manifest.ts — the manifest test and the audit visit the manifest, so a page
 * that exists here but not there is invisible to the sitemap and the gates (and vice versa).
 */
import { lazy, Suspense, type ReactElement } from "react";
import { createBrowserRouter, RouterProvider } from "react-router-dom";
import { RootLayout } from "@/components/layout/RootLayout";
import { ErrorBoundary } from "@/components/system/ErrorBoundary";

const Home = lazy(() => import("@/pages/Home"));
const Services = lazy(() => import("@/pages/Services"));
const About = lazy(() => import("@/pages/About"));
const Quote = lazy(() => import("@/pages/Quote"));
const NotFound = lazy(() => import("@/pages/NotFound"));

/** Minimal, non-shifting fallback: reserves height so the footer does not jump up. */
function Loading(): ReactElement {
  return <div className="min-h-[60dvh]" aria-busy="true" aria-live="polite" />;
}

const wrap = (el: ReactElement): ReactElement => <Suspense fallback={<Loading />}>{el}</Suspense>;

export const router = createBrowserRouter([
  {
    path: "/",
    element: <RootLayout />,
    errorElement: (
      <ErrorBoundary>
        <RootLayout />
      </ErrorBoundary>
    ),
    children: [
      { index: true, element: wrap(<Home />) },
      { path: "services", element: wrap(<Services />) },
      { path: "about", element: wrap(<About />) },
      { path: "quote", element: wrap(<Quote />) },
      { path: "*", element: wrap(<NotFound />) },
    ],
  },
]);

export function App(): ReactElement {
  return <RouterProvider router={router} />;
}
