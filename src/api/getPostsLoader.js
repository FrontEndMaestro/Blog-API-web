import endPoints from "./config";

async function getPostsLoader() {
  try {
    const response = await fetch(
      import.meta.env.VITE_BASE_URL + endPoints.getAllPosts,
    );
    if (response.status >= 400) {
      throw new Error("Server Error");
    }
    const data = await response.json();
    return data;
  } catch (error) {
    console.log(error);
  }
}
export { getPostsLoader };
