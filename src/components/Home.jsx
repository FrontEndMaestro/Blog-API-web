import { Card } from "./Card";
import styles from "../styles/home.module.css";
import { useOutletContext } from "react-router";
function Home() {
  const { posts } = useOutletContext();
  console.log(posts)
  return (
    <>
      <main>
        <header>
          <h1>All Blogs</h1>
        </header>
        <section className={styles["card-container"]}>
          {posts.map((post) => {
            return <Card key={post.id} post={post} />;
          })}
        </section>
      </main>
    </>
  );
}

export { Home };
