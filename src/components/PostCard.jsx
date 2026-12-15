import { useState } from "react";

const palette = ["peach", "blue", "green", "lilac"];

function PostCard({ post, liked, onLike, onComment }) {
  const [showComments, setShowComments] = useState(false);
  const [comment, setComment] = useState("");
  const color = post.color || palette[post.id % palette.length];
  const comments = post.comments || [];

  function submitComment(event) {
    event.preventDefault();
    if (!comment.trim()) return;
    onComment(post.id, comment.trim());
    setComment("");
  }

  return (
    <article className="post-card card-surface">
      <div className="post-author">
        <span className={`avatar avatar-${color}`}>{post.avatar || post.author.slice(0, 1)}</span>
        <div className="author-details">
          <div><strong>{post.author}</strong>{post.handle && <span className="handle">{post.handle}</span>}</div>
          <span className="post-time">{post.time} · Public</span>
        </div>
        <button className="more-button" aria-label="Post options" title="Options">...</button>
      </div>

      <p className="post-content">{post.content}</p>

      <div className="post-stats">
        <span>{post.likes} likes</span>
        <button onClick={() => setShowComments(value => !value)}>{comments.length} comments</button>
      </div>

      <div className="post-actions">
        <button className={liked ? "liked" : ""} onClick={() => onLike(post.id)}><span>{liked ? "♥" : "♡"}</span> Like</button>
        <button onClick={() => setShowComments(value => !value)}><span>▱</span> Comment</button>
        <button onClick={() => navigator.clipboard?.writeText(post.content)}><span>↗</span> Share</button>
      </div>

      {showComments && (
        <div className="comments-area">
          {comments.map((item, index) => (
            <div className="comment-item" key={`${index}-${item.content}`}>
              <span className="avatar avatar-lilac">{item.author.slice(0, 1)}</span>
              <p><strong>{item.author}</strong><span>{item.content}</span></p>
            </div>
          ))}
          <form className="comment-form" onSubmit={submitComment}>
            <span className="avatar avatar-peach">Y</span>
            <input value={comment} onChange={event => setComment(event.target.value)} placeholder="Write a reply..." aria-label="Write a comment" />
            <button type="submit" disabled={!comment.trim()}>Send</button>
          </form>
        </div>
      )}
    </article>
  );
}

export default PostCard;
