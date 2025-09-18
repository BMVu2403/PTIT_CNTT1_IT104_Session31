import type { Post } from "./types";

interface PostListProps {
  posts: Post[];
  onBlockClick: (post: Post) => void;
}

const PostList: React.FC<PostListProps> = ({ posts, onBlockClick }) => {
  return (
    <table className="table">
      <thead>
        <tr>
          <th>STT</th>
          <th>Tiêu đề</th>
          <th>Hình ảnh</th>
          <th>Ngày viết</th>
          <th>Trạng thái</th>
          <th>Chức năng</th>
        </tr>
      </thead>
      <tbody>
        {posts.map((post, index) => (
          <tr key={post.id}>
            <td>{index + 1}</td>
            <td>{post.title}</td>
            <td>
              <img src={post.image} alt={post.title} className="post-img" />
            </td>
            <td>{post.date}</td>
            <td>
              <span
                className={`status ${
                  post.status === "Đã xuất bản"
                    ? "status-publish"
                    : "status-block"
                }`}
              >
                {post.status}
              </span>
            </td>
            <td>
              <button
                className="btn btn-block"
                onClick={() => onBlockClick(post)}
              >
                {post.status === "Đã xuất bản" ? "Chặn" : "Bỏ chặn"}
              </button>
              <button className="btn btn-edit">Sửa</button>
              <button className="btn btn-delete">Xóa</button>
            </td>
          </tr>
        ))}
      </tbody>
    </table>
  );
};

export default PostList;
