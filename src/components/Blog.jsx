import { useOutletContext, useParams } from "react-router";
import { Comment } from "./Comment";
import { useEffect, useState } from "react";
import endPoints from "../api/config";
import styles from "../styles/blog.module.css";
function Blog() {
  const [comments, setComments] = useState([]);
  const [loading, setLoading] = useState(true);
  const posts = useOutletContext();
  const { postId } = useParams();
  const post = posts.find((obj) => {
    return obj.id == postId;
  });

  // let date = new Date(post.createdAt).toLocaleDateString();
  const date = new Intl.DateTimeFormat("en-US", {
    month: "short",
    day: "numeric",
    year: "numeric",
  }).format(new Date(post.createdAt));

  useEffect(() => {
    let ignore = false;
    fetch(import.meta.env.VITE_BASE_URL + endPoints.getPostComments(postId))
      .then((response) => {
        if (response.status >= 400) {
          throw new Error("Server Error");
        }
        return response.json();
      })
      .then((data) => {
        if (!ignore) setComments(data);
        console.log(data);
      })
      .finally(() => setLoading(false));

    return () => {
      ignore = true;
    };
  }, [postId]);

  console.log("loading", loading);
  console.log("setComments", comments.length);

  return (
    <>
      <article className={styles["main-content"]}>
        <header>
          <h1>{post.title}</h1>
          <div className={styles["header-wrapper"]}>
            <h2>{post.author.name}</h2>
            <span>{date}</span>
          </div>
        </header>
        <hr />
        <img src={post.pictureUrl} alt="" />
        <section className={styles["text"]}>{post.text}</section>

        <hr className={styles.line} />
        <section className={styles["comment-section"]}>
          {loading == true ? (
            <h1>Loading...</h1>
          ) : comments.length === 0 ? (
            <h1>No Comments</h1>
          ) : (
            comments.map((comment) => {
              return <Comment key={comment.id} comment={comment} />;
            })
          )}
        </section>
      </article>
    </>
  );
}

export { Blog };
