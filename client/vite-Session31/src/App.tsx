import { useEffect, useState } from "react";
import axios from "axios";
import PostList from "./components/PostList";
import PostForm from "./components/PostForm";
import ConfirmModal from "./components/ConfirmModal";
import type { Post } from "./components/types";
import "./index.css";

function App() {
  const [posts, setPosts] = useState<Post[]>([]);
  const [showForm, setShowForm] = useState(false);
  const [confirmPost, setConfirmPost] = useState<Post | null>(null);

  useEffect(() => {
    fetchPosts();
  }, []);

  const fetchPosts = async () => {
    const res = await axios.get<Post[]>("http://localhost:3000/posts");
    setPosts(res.data);
  };

  const addPost = async (post: Omit<Post, "id">) => {
    await axios.post("http://localhost:3000/posts", post);
    fetchPosts();
    setShowForm(false);
  };

  // Toggle trạng thái Xuất bản / Ngừng xuất bản
  const toggleStatus = async (post: Post) => {
    const updated = {
      ...post,
      status: post.status === "Đã xuất bản" ? "Ngừng xuất bản" : "Đã xuất bản",
    };
    await axios.put(`http://localhost:3000/posts/${post.id}`, updated);
    setConfirmPost(null); // đóng modal
    fetchPosts();
  };

  return (
    <div className="container">
      <div className="header">
        <h2>Quản lý bài viết</h2>
        <button className="btn-add" onClick={() => setShowForm(true)}>
          Thêm mới bài viết
        </button>
      </div>

      <PostList posts={posts} onBlockClick={setConfirmPost} />

      {showForm && (
        <PostForm addPost={addPost} closeForm={() => setShowForm(false)} />
      )}

      {confirmPost && (
        <ConfirmModal
          message="Bạn có chắc chắn muốn ngừng xuất bản bài viết?"
          onCancel={() => setConfirmPost(null)}
          onConfirm={() => toggleStatus(confirmPost)}
        />
      )}
    </div>
  );
}

export default App;
