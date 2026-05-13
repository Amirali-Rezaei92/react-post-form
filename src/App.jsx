import { useEffect, useState } from "react";
import PostForm from "./components/PostForm";
import "./App.css";

const API = "https://67c5b4f3351c081993fb1ab6.mockapi.io/api/posts";

function App() {
  const [posts, setPosts] = useState([]);

  // Fetch posts
  const fetchPosts = async () => {
    try {
      const res = await fetch(API);
      const data = await res.json();
      setPosts(data);
    } catch (error) {
      console.error("Fetch error:", error);
    }
  };

  useEffect(() => {
    fetchPosts();
  }, []);

  return (
    <div className="app-container">
      <h1>React Post Form</h1>

      <PostForm API={API} onPostCreated={fetchPosts} />

      <h2>Posts List</h2>
      <ul className="post-list">
        {posts.map((p) => (
          <li key={p.id} className="post-item">
            <h3>{p.title}</h3>
            <p>{p.body}</p>
            <span>✍️ {p.author}</span>
            <span className={p.public ? "public" : "draft"}>
              {p.public ? "Public" : "Draft"}
            </span>
          </li>
        ))}
      </ul>
    </div>
  );
}

export default App
