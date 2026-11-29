import { createBrowserRouter } from "react-router"

import LayoutPrincipal from "../../layouts/LayoutPrincipal/LayoutPrincipal"
import App from "../App"
import MeusPresets from "../../features/presets/pages/MeusPresets"

export const router = createBrowserRouter([
  {
    element: <LayoutPrincipal />,
    children: [
      { index: true, element: <App /> },
      { path: "meus-presets", element: <MeusPresets/> },
    ],
  },
])