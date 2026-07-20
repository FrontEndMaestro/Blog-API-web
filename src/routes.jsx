import { createBrowserRouter } from "react-router";
import App from "./App";
import { Home } from "./components/Home";
import { getPostsLoader } from "./api/getPostsLoader";
import { Blog } from "./components/Blog";

const router = createBrowserRouter([
  {
    element: <App />,
    children: [
      {
        index: true,
        Component: Home,
      },
      {
        path: "/post/:postId",
        Component: Blog,
      },
    ],
    loader: async function () {
      const data = await getPostsLoader();
      return data;
    },
  },
]);

export default router;
