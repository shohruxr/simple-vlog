import {
  createBrowserRouter,
  // Link,
  Outlet,
  RouterProvider,
} from "react-router-dom";

import { lazy, Suspense } from "react";

import ErrorHandler from "./Navigation/ErroraHandler";
import Loader from "./Navigation/Loader";

const HomePage = lazy(() => import("./pages/HomePage"));
const ArticlePage = lazy(() => import("./pages/ArticlePage"));

function Layout() {
  return (
    <>
      <ErrorHandler>
        <Suspense fallback={<Loader />}>
          <Outlet />
        </Suspense>
      </ErrorHandler>
    </>
  );
}

const router = createBrowserRouter([
  {
    path: "/",
    element: <Layout />,
    children: [
      { index: true, element: <HomePage /> },
      { path: "article/:slug", element: <ArticlePage /> },
    ],
  },
]);

function App() {
  return <RouterProvider router={router} />;
}
export default App;
