import { createBrowserRouter } from "react-router"

import LayoutPrincipal from "../../layouts/LayoutPrincipal/LayoutPrincipal"
import App from "../App"
import MeusPresets from "../../pages/MeusPresets"

export const router = createBrowserRouter([
  {
    element: <LayoutPrincipal />,
    children: [
      { index: true, element: <App /> },
      { path: "meus-logs", element: <MeusPresets/> },
    ],
  },
])