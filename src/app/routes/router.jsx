import { createBrowserRouter } from "react-router"

import MainLayout from "../../layouts/MainLayout/MainLayout"
import App from "../App"
import MeusPresets from "../../pages/MeusPresets"

export const router = createBrowserRouter([
  {
    element: <MainLayout />,
    children: [
      { index: true, element: <App /> },
      { path: "meus-logs", element: <MeusPresets/> },
    ],
  },
])