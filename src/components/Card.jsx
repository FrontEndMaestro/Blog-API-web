import cardPic from "../assets/blog-img3.jpg";
import style from "../styles/card.module.css";
import { Link } from "react-router";

function Card({ post }) {
  let date = new Date(post.createdAt).toLocaleDateString();

  return (
    <aside className={style.wrapper}>
      <Link to={`post/${post.id}`} className={style.link}>
        <time dateTime={post.createdAt} className={style.time}>
          {date}
        </time>
        {post.pictureUrl != null ? (
          <img
            className={style["blog-image"]}
            src={post.pictureUrl}
            alt=""
            height="180"
            width="280"
          />
        ) : (
          <img
            className={style["blog-image"]}
            src={cardPic}
            alt=""
            height="180"
            width="280"
          />
        )}

        <h2>{post.title}</h2>
        <p>
          <div
            dangerouslySetInnerHTML={{
              __html: post.text.slice(0, 200) + "...",
            }}
          ></div>
        </p>
      </Link>
    </aside>
  );
}

export { Card };
