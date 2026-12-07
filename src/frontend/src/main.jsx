import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import App from "./App.jsx";

import Login from "./pages/Logins/Login.jsx";
import ErrorPage from "./routes/ErrorPage";

import { createBrowserRouter, Navigate, RouterProvider } from "react-router-dom";
import Register from "./pages/Logins/Register.jsx";
import AppLogged from "./AppLogged.jsx";
import HomePage from "./pages/Home/HomePage.jsx";
import SongView from "./pages/Song/SongView.jsx";
import { ExpandedProvider } from "./context/ExpandedContext.jsx";
import PlaylistPage from "./pages/Playlists/PlaylistPage.jsx";
import AppDefault from "./AppDefault.jsx";
import { PlayerProvider } from "./context/PlayerContext.jsx";
import { ThemeProvider } from "./context/ThemeContext.jsx";
import { PlaylistProvider } from "./context/PlaylistContext.jsx";
import AlbumPage from "./pages/Album/AlbumPage.jsx";
import ProtectedRoute from "./components/ProtectedRoute.jsx";


const router = createBrowserRouter([
  {
    path: "/",
    element: <App />,
    errorElement: <ErrorPage />,
  },
  {
    path: "/login",
    element: <Login />,
  },
  {
    path: "/register",
    element: <Register />,
  },
  {
    path: "/home",
    element: (
      <ProtectedRoute>
        <PlaylistProvider>
          <AppLogged />
        </PlaylistProvider>
      </ProtectedRoute>
    ),
    children: [
      { index: true, element: <Navigate to="home-page" replace /> },
      {
        path: "home-page",
        element: <HomePage />,
      },
      {
        path: "song-view",
        element: <SongView />,
      },
    ],
  },
  {
    path: "default",
    element: (
      <ProtectedRoute>
        <PlaylistProvider>
          <AppDefault />
        </PlaylistProvider>
      </ProtectedRoute>
    ),
    children: [
      { index: true, element: <Navigate to="/home/home-page" replace /> },
      {
        path: "playlist",
        element: <PlaylistPage />,
      },
      {
        path: "album",
        element: <AlbumPage />,
      },
    ],
  }
]);

createRoot(document.getElementById("root")).render(
  <StrictMode>
    <ThemeProvider>
      <ExpandedProvider>
        <PlayerProvider>
          <RouterProvider router={router} />
        </PlayerProvider>
      </ExpandedProvider>
    </ThemeProvider>
  </StrictMode>,
);
