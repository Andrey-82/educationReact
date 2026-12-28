import { createBrowserRouter } from "react-router";
import App from "app/App.tsx";
import { TaskPage } from "pages/tasks";
import { NotFoundPage } from "pages/notFound";
import { RegisterPage } from "pages/register";
import { SubscribePage } from "pages/subscribe";

export const router = createBrowserRouter([
  {
    path: "/",
    element: <App />,
    children: [
      {
        index: true,
        element: <TaskPage />,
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
