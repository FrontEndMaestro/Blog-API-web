import { useNavigate, useOutletContext, useParams } from "react-router";
import { Comment } from "./Comment";
import { Fragment, useEffect, useState } from "react";
import endPoints from "../api/config";
import styles from "../styles/blog.module.css";
import { getJwt } from "../api/localStorage";

function Blog() {
  const [comments, setComments] = useState([]);
  const [loading, setLoading] = useState(true);
  const { posts, loggedIn } = useOutletContext();
  const { postId } = useParams();
  const post = posts.find((obj) => {
    return obj.id == postId;
  });

  const navigate = useNavigate();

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

  console.log("comments in state are", comments);

  async function addComment(e) {
    e.preventDefault();
    const formData = new FormData(e.target);
    console.log(Object.fromEntries(formData.entries()));
    let response = await fetch(
      import.meta.env.VITE_BASE_URL + endPoints.createComment(postId),
      {
        method: "POST",
        headers: {
          Authorization: `Bearer ${getJwt()}`,
          "Content-Type": "application/json",
        },

        body: JSON.stringify(Object.fromEntries(formData.entries())),
      },
    );
    let jsonResponse = await response.json();
    console.log("Response is ", jsonResponse);
    //navigate(0);
    console.log("state is", comments);
    let comment = {
      ...jsonResponse.comment,
      author: { name: jsonResponse.userName },
    };
    console.log("final comment is", comment);
    setComments((prev) => [...prev, comment]);
    e.target.reset();
  }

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
        <img src={post.pictureUrl} alt="" className={styles['main-pic']} />
        <section className={styles["text"]}>
          <div dangerouslySetInnerHTML={{ __html: post.text }}></div>
        </section>

        <hr className={styles.line} />
        <section className={styles["comment-section"]}>
          <h1>Comments</h1>
          {loading == true ? (
            <h1>Loading...</h1>
          ) : comments.length === 0 ? (
            <h1>No Comments</h1>
          ) : (
            comments.map((comment) => {
              return (
                <Fragment key={comment.id}>
                  <Comment comment={comment} />
                  <hr />
                </Fragment>
              );
            })
          )}
        </section>

        {loggedIn == true ? (
          <form onSubmit={addComment} className={styles["add-comment"]}>
            <input
              type="text"
              placeholder="Add comment"
              name="text"
              id="text"
            />
            <button type="submit">+</button>
          </form>
        ) : (
          <p>Login to comment on a post.</p>
        )}
      </article>
    </>
  );
}

export { Blog };
