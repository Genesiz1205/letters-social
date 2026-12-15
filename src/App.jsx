import { useEffect, useMemo, useState } from "react";
import Header from "./components/Header";
import NewsFeed from "./components/NewsFeed";
import Footer from "./components/Footer";
import { initialPosts } from "./data/posts";

const people = [{ name: "Minh Anh", initials: "MA", color: "peach", note: "Design & sunny days" }, { name: "Quoc Bao", initials: "QB", color: "blue", note: "Exploring Saigon" }, { name: "Hoai Nam", initials: "HN", color: "green", note: "Code, coffee, repeat" }, { name: "Thu Ha", initials: "TH", color: "lilac", note: "Collecting little things" }];
const stories = [{ name: "Your story", initials: "+", color: "peach", own: true }, { name: "Minh Anh", initials: "MA", color: "blue" }, { name: "Thu Ha", initials: "TH", color: "lilac" }, { name: "Gia Huy", initials: "GH", color: "green" }, { name: "Quoc Bao", initials: "QB", color: "peach" }];
function saved(key, fallback) { try { return JSON.parse(localStorage.getItem(key)) ?? fallback; } catch { return fallback; } }

function App() {
  const [posts, setPosts] = useState(() => saved("letters-posts", initialPosts));
  const [liked, setLiked] = useState(() => saved("letters-liked", []));
  const [following, setFollowing] = useState(() => saved("letters-following", []));
  const [activeNav, setActiveNav] = useState("For you");
  const [query, setQuery] = useState("");
  const [draft, setDraft] = useState("");
  const [notice, setNotice] = useState("");
  useEffect(() => { localStorage.setItem("letters-posts", JSON.stringify(posts)); }, [posts]);
  useEffect(() => { localStorage.setItem("letters-liked", JSON.stringify(liked)); }, [liked]);
  useEffect(() => { localStorage.setItem("letters-following", JSON.stringify(following)); }, [following]);
  useEffect(() => { document.title = "Letters - Your little corner"; }, []);
  const visiblePosts = useMemo(() => posts.filter(post => `${post.author} ${post.content}`.toLowerCase().includes(query.toLowerCase()) && (activeNav !== "Following" || post.author === "You" || following.includes(post.author))), [posts, query, activeNav, following]);
  function toast(message) { setNotice(message); window.setTimeout(() => setNotice(""), 2500); }
  function createPost(event) { event.preventDefault(); if (!draft.trim()) return; setPosts(current => [{ id: Date.now(), author: "You", handle: "@you", avatar: "Y", color: "peach", time: "Just now", content: draft.trim(), likes: 0, comments: [] }, ...current]); setDraft(""); toast("Your story has been shared"); }
  function toggleLike(id) { const active = liked.includes(id); setLiked(current => active ? current.filter(item => item !== id) : [...current, id]); setPosts(current => current.map(post => post.id === id ? { ...post, likes: Math.max(0, post.likes + (active ? -1 : 1)) } : post)); }
  function addComment(id, content) { setPosts(current => current.map(post => post.id === id ? { ...post, comments: [...(post.comments || []), { author: "You", content }] } : post)); }
  return <div className="app-shell"><Header query={query} setQuery={setQuery} onHome={() => { setActiveNav("For you"); setQuery(""); }} /><div className="layout">
    <aside className="left-sidebar"><div className="sidebar-label">YOUR SPACE</div>{["For you", "Following", "Messages", "Saved"].map((item, i) => <button key={item} className={`nav-item ${activeNav === item ? "selected" : ""}`} onClick={() => setActiveNav(item)}><span className="nav-icon">{["⌂", "♡", "▤", "♧"][i]}</span>{item}{item === "Messages" && <span className="nav-badge">2</span>}</button>)}<div className="sidebar-divider"/><div className="sidebar-label">YOUR LITTLE CORNERS</div><div className="space-link"><span className="space-dot mint"/>Slow days</div><div className="space-link"><span className="space-dot lavender"/>Coffee & chats</div><button className="new-space" onClick={() => toast("A new corner is coming soon")}>+ Create a corner</button><div className="sidebar-note"><span>✳</span><p>Share the little things that make your day.</p></div></aside>
    <main className="feed-column"><div className="welcome-row"><div><span className="eyebrow">TUESDAY, DECEMBER 15</span><h1>Good morning, <em>you</em> ☀</h1><p>A new day, a fresh page.</p></div><span className="sun-doodle">✳</span></div>
      <section className="stories-card"><div className="section-heading"><div><h2>Little stories</h2><p>A glimpse into someone's day</p></div><button className="text-button" onClick={() => toast("You are all caught up")}>See all <span>→</span></button></div><div className="stories-list">{stories.map(story => <button className="story" key={story.name} onClick={() => toast(story.own ? "Share your first story" : `Viewing ${story.name}'s story`)}><span className={`story-ring ${story.own ? "own-story" : ""}`}><span className={`avatar avatar-${story.color}`}>{story.initials}</span>{story.own && <i>+</i>}</span><span>{story.name}</span></button>)}</div></section>
      <form className="composer card-surface" onSubmit={createPost}><div className="composer-top"><span className="avatar avatar-peach">Y</span><textarea aria-label="What's on your mind?" placeholder="What's on your mind today?" value={draft} onChange={event => setDraft(event.target.value)} rows="2"/></div><div className="composer-bottom"><span className="composer-prompt">✿ &nbsp; A little thing worth remembering...</span><button className="share-button" type="submit" disabled={!draft.trim()}>Share <span>↗</span></button></div></form>
      <div className="feed-heading"><div><span className="eyebrow">THE FLOW</span><h2>{activeNav === "Following" ? "People you follow" : "Your feed"}</h2></div><button className="sort-button" onClick={() => toast("Showing newest stories")}>Latest <span>⌄</span></button></div><NewsFeed posts={visiblePosts} liked={liked} onLike={toggleLike} onComment={addComment}/></main>
    <aside className="right-sidebar"><section className="side-card"><div className="section-heading side-heading"><div><h2>Meet new friends</h2><p>Kindred spirits nearby</p></div><span className="sparkle">✳</span></div><div className="people-list">{people.map(person => <div className="person-row" key={person.name}><span className={`avatar avatar-${person.color}`}>{person.initials}</span><div className="person-info"><strong>{person.name}</strong><span>{person.note}</span></div><button className={`follow-button ${following.includes(person.name) ? "is-following" : ""}`} onClick={() => setFollowing(current => current.includes(person.name) ? current.filter(n => n !== person.name) : [...current, person.name])}>{following.includes(person.name) ? "Following" : "+ Follow"}</button></div>)}</div><button className="see-more" onClick={() => toast("Finding kindred spirits for you")}>Discover more friends <span>→</span></button></section>
      <section className="side-card trending-card"><div className="section-heading side-heading"><div><h2>Popular today</h2><p>Stories on everyone's mind</p></div><span className="sparkle">♡</span></div>{[["01", "#slowweekend", "128 stories"], ["02", "#morningcoffee", "86 stories"], ["03", "#littlethings", "54 stories"]].map(([num, tag, count]) => <button className="trend" key={tag} onClick={() => setQuery(tag.slice(1))}><span className="trend-number">{num}</span><span><strong>{tag}</strong><small>{count}</small></span><span className="trend-arrow">↗</span></button>)}</section>
      <div className="quote-card"><span>“</span><p>Happiness is having someone who listens to your little stories.</p><small>— A friend of Letters</small><i>✿</i></div><Footer/></aside>
  </div>{notice && <div className="toast" role="status">{notice}</div>}</div>;
}
export default App;
