import { useEffect, useState } from "react";
import type { Post } from "./types";
import AlertModal from "./AlertModal";
import ConfirmModal from "./ConfirmModal";

interface PostFormProps {
  addPost: (post: Omit<Post, "id">) => void;
  updatePost: (post: Post) => void;
  closeForm: () => void;
  existingPosts: Post[];
  editData?: Post | null;
}

const PostForm: React.FC<PostFormProps> = ({
  addPost,
  updatePost,
  closeForm,
  existingPosts,
  editData,
}) => {
  const [title, setTitle] = useState("");
  const [image, setImage] = useState("");
  const [content, setContent] = useState("");
  const [alert, setAlert] = useState<string | null>(null);
  const [confirmReset, setConfirmReset] = useState(false);

  useEffect(() => {
    if (editData) {
      setTitle(editData.title);
      setImage(editData.image);
      setContent(editData.content);
    }
  }, [editData]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();

    // Validate
    if (!title.trim()) return setAlert("Tên bài viết không được phép để trống");
    if (!image.trim()) return setAlert("Hình ảnh không được phép để trống");
    if (!content.trim()) return setAlert("Nội dung không được phép để trống");

    const isDuplicate = existingPosts.some(
      (p) =>
        p.title.toLowerCase() === title.trim().toLowerCase() &&
        p.id !== editData?.id
    );
    if (isDuplicate) return setAlert("Tên bài viết đã tồn tại");

    if (editData) {
      // Update
      const updated: Post = {
        ...editData,
        title,
        image,
        content,
      };
      updatePost(updated);
    } else {
      // Add new
      const newPost: Omit<Post, "id"> = {
        title,
        image,
        content,
        date: new Date().toISOString().split("T")[0],
        status: "Đã xuất bản",
      };
      addPost(newPost);
    }
  };

  const resetForm = () => {
    setTitle("");
    setImage("");
    setContent("");
    setConfirmReset(false);
  };

  return (
    <div className="overlay">
      <div className="form-container">
        <button className="close-btn" onClick={closeForm}>
          ✖
        </button>
        <h3>{editData ? "Cập nhật bài viết" : "Thêm mới bài viết"}</h3>
        <form onSubmit={handleSubmit}>
          <label>Tên bài viết</label>
          <input
            type="text"
            value={title}
            onChange={(e) => setTitle(e.target.value)}
          />

          <label>Hình ảnh</label>
          <input
            type="text"
            value={image}
            onChange={(e) => setImage(e.target.value)}
          />

          <label>Nội dung</label>
          <textarea
            value={content}
            onChange={(e) => setContent(e.target.value)}
          />

          <div className="form-actions">
            {!editData && (
              <button
                type="button"
                className="btn btn-reset"
                onClick={() => setConfirmReset(true)}
              >
                Làm mới
              </button>
            )}
            <button type="submit" className="btn btn-submit">
              {editData ? "Cập nhật" : "Xuất bản"}
            </button>
          </div>
        </form>
      </div>

      {alert && <AlertModal message={alert} onClose={() => setAlert(null)} />}
      {confirmReset && (
        <ConfirmModal
          message="Bạn có chắc chắn muốn xóa hết dữ liệu trong form?"
          onCancel={() => setConfirmReset(false)}
          onConfirm={resetForm}
        />
      )}
    </div>
  );
};

export default PostForm;
