import { useEffect, useState } from 'react';
import { useRouter } from 'next/router';
import Link from 'next/link';
import { CommentTable } from '../components/CommentTable';
import { useCommentContext } from '../context/CommentContext';

export default function Dashboard() {
  const { comments, deleteComment } = useCommentContext();
  const [filteredComments, setFilteredComments] = useState(comments);
  const router = useRouter();

  useEffect(() => {
    const isLoggedIn = localStorage.getItem('isLoggedIn');
    if (isLoggedIn !== 'true') {
      router.push('/');
    }
  }, []);

  useEffect(() => {
    setFilteredComments(comments);
  }, [comments]);

  const handleDelete = (id: number) => {
    deleteComment(id);
  };

  const handleSearch = (searchTerm: string) => {
    const term = searchTerm.toLowerCase();
    const filtered = comments.filter(
      (comment) =>
        comment.name.toLowerCase().includes(term) ||
        comment.email.toLowerCase().includes(term) ||
        comment.body.toLowerCase().includes(term)
    );
    setFilteredComments(filtered);
  };

  const handleLogout = () => {
    localStorage.removeItem('isLoggedIn');
    router.push('/');
  };

  return (
    <div className="container mt-5">
      <div
        className="d-flex
                  flex-column
                  flex-md-row
                  justify-content-between
                  align-items-start
                  align-items-md-center
                  gap-3
                  mb-4"
        >
        <h2 className="mb-0">Comments Dashboard</h2>
        <div className="d-flex flex-column flex-md-row gap-2 w-100 w-md-auto">
          <Link href="/newComment" className="btn btn-success w-100 w-md-auto">
            + New Comment
          </Link>
          <button className="btn btn-outline-danger w-100 w-md-auto" onClick={handleLogout}>
            Logout
          </button>
        </div>
      </div>
      <CommentTable comments={filteredComments} onDelete={handleDelete} onSearch={handleSearch} />
    </div>
  );
}
