/* eslint-disable react-hooks/exhaustive-deps */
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
  const [editPost, setEditPost] = useState<Post | null>(null);
  const [keyword, setKeyword] = useState("");
  const [filter, setFilter] = useState("all"); // trạng thái lọc
  const [deleteTarget, setDeleteTarget] = useState<Post | null>(null);

  useEffect(() => {
    fetchPosts();
  }, [keyword, filter]);

  const fetchPosts = async () => {
    let url = "http://localhost:3000/posts";

    const params: string[] = [];
    if (keyword.trim()) {
      params.push(`title_like=${keyword.trim()}`);
    }
    if (filter === "published") {
      params.push(`status=Đã xuất bản`);
    } else if (filter === "blocked") {
      params.push(`status=Ngừng xuất bản`);
    }
    if (params.length > 0) {
      url += `?${params.join("&")}`;
    }

    const res = await axios.get<Post[]>(url);
    setPosts(res.data);
  };

  const addPost = async (post: Omit<Post, "id">) => {
    await axios.post("http://localhost:3000/posts", post);
    fetchPosts();
    setShowForm(false);
  };

  const updatePost = async (post: Post) => {
    await axios.put(`http://localhost:3000/posts/${post.id}`, post);
    fetchPosts();
    setEditPost(null);
    setShowForm(false);
  };

  // Chặn hoặc bỏ chặn
  const toggleStatus = async (post: Post) => {
    const updated = {
      ...post,
      status: post.status === "Đã xuất bản" ? "Ngừng xuất bản" : "Đã xuất bản",
    };
    await axios.put(`http://localhost:3000/posts/${post.id}`, updated);
    fetchPosts(); // load lại danh sách
  };

  // Xóa bài viết
  const deletePost = async (post: Post) => {
    await axios.delete(`http://localhost:3000/posts/${post.id}`);
    fetchPosts(); // load lại danh sách
    setDeleteTarget(null); // đóng modal
  };

  return (
    <div className="container">
      <div className="header">
        <input
          type="text"
          placeholder="Nhập từ khóa tìm kiếm"
          value={keyword}
          onChange={(e) => setKeyword(e.target.value)}
          className="search-input"
        />

        <select
          className="filter-select"
          value={filter}
          onChange={(e) => setFilter(e.target.value)}
        >
          <option value="all">Tất cả</option>
          <option value="published">Đã xuất bản</option>
          <option value="blocked">Ngừng xuất bản</option>
        </select>

        <button
          className="btn-add"
          onClick={() => {
            setShowForm(true);
            setEditPost(null);
          }}
        >
          Thêm mới bài viết
        </button>
      </div>

      {posts.length > 0 ? (
        <PostList
          posts={posts}
          onEditClick={setEditPost}
          onBlockClick={toggleStatus}
          onDeleteClick={(post) => setDeleteTarget(post)}
        />
      ) : (
        <div className="no-result">Không có kết quả tìm kiếm</div>
      )}

      {(showForm || editPost) && (
        <PostForm
          addPost={addPost}
          updatePost={updatePost}
          closeForm={() => {
            setShowForm(false);
            setEditPost(null);
          }}
          existingPosts={posts}
          editData={editPost}
        />
      )}

      {deleteTarget && (
        <ConfirmModal
          message={`Bạn có chắc chắn muốn xóa bài viết "${deleteTarget.title}"?`}
          onCancel={() => setDeleteTarget(null)}
          onConfirm={() => deletePost(deleteTarget)}
        />
      )}
    </div>
  );
}

export default App;
