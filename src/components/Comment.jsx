import { useState } from "react";
import endPoints from "../api/config";
import FavoriteBorderIcon from "@mui/icons-material/FavoriteBorder";
import FavoriteIcon from "@mui/icons-material/Favorite";
import styles from "../styles/comment.module.css";

function Comment({ comment }) {
  const [commentData, setCommentData] = useState(comment);
  const [liked, setLiked] = useState(false);
  let date = new Date(comment.createdAt).toLocaleDateString();

  console.log(date);
  return (
    <article className={styles["container"]}>
      <header>
        <h3>{comment.author.name}</h3>
        <p>{date}</p>
      </header>

      <div className={styles["wrapper"]}>
        <p>{comment.text}</p>

        <div className={styles["like-container"]}>
          <button
            onClick={() => likeComment(comment.id, setCommentData, setLiked)}
            className={styles["like-btn"]}
          >
            {liked ? <FavoriteIcon className={styles['svg-filled']}/> : <FavoriteBorderIcon />}
          </button>
          <span>{commentData.likes}</span>
        </div>
      </div>
    </article>
  );
}

async function likeComment(commentId, setCommentData, setLiked) {
  const response = await fetch(
    import.meta.env.VITE_BASE_URL + endPoints.likeComment(commentId),
    { method: "POST" },
  );
  const json = await response.json();
  let newObj = { ...json };
  setCommentData(newObj);
  setLiked(true);
  console.log("coments are", newObj);
}

export { Comment };
