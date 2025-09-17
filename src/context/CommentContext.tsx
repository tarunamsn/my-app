import { createContext, useContext, useState, ReactNode, useEffect } from 'react';

export interface Comment {
  postId: number;
  id: number;
  name: string;
  email: string;
  body: string;
}

interface CommentContextType {
  comments: Comment[];
  getNextId: () => number;
  setComments: (comments: Comment[]) => void;
  addComment: (comment: Omit<Comment, 'id'>) => void;
  deleteComment: (id: number) => void;
}

const CommentContext = createContext<CommentContextType | undefined>(undefined);

export const useCommentContext = () => {
  const context = useContext(CommentContext);
  if (!context) throw new Error('CommentContext must be used within CommentProvider');
  return context;
};

const LOCAL_STORAGE_KEY = 'comments';

export const CommentProvider = ({ children }: { children: ReactNode }) => {
  const [comments, setCommentsState] = useState<Comment[]>([]);
  const [maxId, setMaxId] = useState(0);

  const updateMaxId = (data: Comment[]) => {
    const max = data.length > 0 ? Math.max(...data.map((c) => c.id)) : 499;
    setMaxId(max);
  };

  useEffect(() => {
    const saved = localStorage.getItem(LOCAL_STORAGE_KEY);
    if (saved) {
      const parsed = JSON.parse(saved);
      setCommentsState(parsed);
      updateMaxId(parsed);
    } else {
      // Fetch from API first time only
      const fetchInitial = async () => {
        const res = await fetch('https://jsonplaceholder.typicode.com/comments');
        const data = await res.json();
        setCommentsState(data);
        localStorage.setItem(LOCAL_STORAGE_KEY, JSON.stringify(data));
        updateMaxId(data);
      };
      fetchInitial();
    }
  }, []);

  const saveToStorage = (data: Comment[]) => {
    localStorage.setItem(LOCAL_STORAGE_KEY, JSON.stringify(data));
  };

  const setComments = (newComments: Comment[]) => {
    setCommentsState(newComments);
    saveToStorage(newComments);
    updateMaxId(newComments);
  };

  const getNextId = () => maxId + 1;

  const addComment = (comment: Omit<Comment, 'id'>) => {
    const id = getNextId();
    const newComment = { ...comment, id };
    const updated = [...comments, newComment];
    setCommentsState(updated);
    saveToStorage(updated);
    setMaxId(id);
  };

  const deleteComment = (id: number) => {
    const updated = comments.filter((c) => c.id !== id);
    setCommentsState(updated);
    saveToStorage(updated);
  };

  return (
    <CommentContext.Provider value={{ comments, setComments, getNextId, addComment, deleteComment }}>
      {children}
    </CommentContext.Provider>
  );
};
