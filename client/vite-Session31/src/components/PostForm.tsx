import { useState } from "react";
import type { Post } from "./types";

interface PostFormProps {
  addPost: (post: Omit<Post, "id">) => void;
  closeForm: () => void;
}

const PostForm: React.FC<PostFormProps> = ({ addPost, closeForm }) => {
  const [title, setTitle] = useState("");
  const [image, setImage] = useState("");
  const [content, setContent] = useState("");

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const newPost: Omit<Post, "id"> = {
      title,
      image,
      content,
      date: new Date().toISOString().split("T")[0],
      status: "Đã xuất bản",
    };
    addPost(newPost);
  };

  return (
    <div className="overlay">
      <div className="form-container">
        <button className="close-btn" onClick={closeForm}>
          ✖
        </button>
        <h3>Thêm mới bài viết</h3>
        <form onSubmit={handleSubmit}>
          <label>Tên bài viết</label>
          <input
            type="text"
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            required
          />

          <label>Hình ảnh (URL)</label>
          <input
            type="text"
            value={image}
            onChange={(e) => setImage(e.target.value)}
            required
          />

          <label>Nội dung</label>
          <textarea
            value={content}
            onChange={(e) => setContent(e.target.value)}
            required
          />

          <div className="form-actions">
            <button type="button" className="btn btn-reset" onClick={closeForm}>
              Làm mới
            </button>
            <button type="submit" className="btn btn-submit">
              Xuất bản
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default PostForm;
