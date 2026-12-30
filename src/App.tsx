import {
  createBrowserRouter,
  // Link,
  Outlet,
  RouterProvider,
} from "react-router-dom";

import { lazy, Suspense, useEffect, useState } from "react";

import ErrorHandler from "./Navigation/ErroraHandler";
import Loader from "./Navigation/Loader";
import NotFound from "./Navigation/NotFound";
import { getCurrentUser } from "./api/user";

const SignIn = lazy(() => import("./pages/SignIn"));
const NewArticle = lazy(() => import("./pages/NewArticle"));
const SignUp = lazy(() => import("./pages/SignUp"));
const HomePage = lazy(() => import("./pages/HomePage"));
const ArticlePage = lazy(() => import("./pages/ArticlePage"));
const Header = lazy(() => import("./components/Header/Header"));
const ProfilePage = lazy(() => import("./pages/ProfilePage"));
const Settings = lazy(() => import("./pages/Settings"));
const EditArticle = lazy(() => import("./pages/EditArticle"));

function Layout() {
  const [user, setUser] = useState(null);
  useEffect(() => {
    async function checkUser() {
      try {
        const currentUser = await getCurrentUser();
        setUser(currentUser);
      } catch (error) {
        console.error("Error occured", error);
        setUser(null);
      }
    }
    checkUser();
  }, []);
  return (
    <>
      <Header user={user} />
      <ErrorHandler>
        <Suspense fallback={<Loader />}>
          <Outlet context={{ user, setUser }} />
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
      { path: "articles/:slug", element: <ArticlePage /> },
      { path: "/login", element: <SignIn /> },
      { path: "/signup", element: <SignUp /> },
      { path: "/profile", element: <ProfilePage /> },
      { path: "/profile/:username", element: <ProfilePage /> },
      { path: "/settings", element: <Settings /> },
      { path: "/articles/new", element: <NewArticle /> },
      { path: "/articles/:slug/edit", element: <EditArticle /> },
      { path: "*", element: <NotFound /> },
    ],
  },
]);

function App() {
  return <RouterProvider router={router} />;
}
export default App;
