import PostCard from "./PostCard";
function NewsFeed({ posts, liked, onLike, onComment }) {
  if (!posts.length) return <div className="empty-feed"><span>✿</span><h3>No stories here just yet</h3><p>Try another search, or share the first little story.</p></div>;
  return <section className="feed" aria-label="Latest stories">{posts.map(post => <PostCard key={post.id} post={post} liked={liked.includes(post.id)} onLike={onLike} onComment={onComment}/>)}</section>;
}
export default NewsFeed;
