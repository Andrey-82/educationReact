import { createBrowserRouter } from "react-router";
import App from "app/App.tsx";
import { TaskPage } from "pages/tasks";
import { NotFoundPage } from "pages/notFound";
import { RegisterPage } from "pages/register";
import { SubscribePage } from "pages/subscribe";
import { RefPage } from "pages/refExamples";

export const router = createBrowserRouter([
  {
    path: "/",
    element: <App />,
    children: [
      {
        index: true,
        element: <RefPage />,
      },
      {
        path: "tasks",
        element: <TaskPage />,
      },
      {
        path: "register",
        element: <RegisterPage />,
      },
      {
        path: "subscribe",
        element: <SubscribePage />,
      },
      {
        path: "*",
        element: <NotFoundPage />,
      },
    ],
  },
]);
