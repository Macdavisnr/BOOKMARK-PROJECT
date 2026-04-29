import { useEffect, useState } from "react";
import Sidebar from "./components/Sidebar";
import Navbar from "./components/Navbar";
import HeroSection from "./components/HeroSection";
import Footer from "./components/Footer";
import AddBookmark, {
  type BookmarkFormValues,
} from "./components/pages/+AddBookmark";
import EditBookmark from "./components/pages/EditBookmark";
import { bookmarks as initialBookmarks } from "./data/bookmarks";
import type { Bookmark } from "./types";

const BOOKMARKS_STORAGE_KEY = "bookmanager-bookmarks";

const formatDate = (date: Date) =>
  date.toLocaleDateString("en-GB", {
    day: "2-digit",
    month: "short",
  });

export default function App() {
  const [bookmarks, setBookmarks] = useState<Bookmark[]>(() => {
    if (typeof window === "undefined") {
      return initialBookmarks;
    }

    const storedBookmarks = window.localStorage.getItem(BOOKMARKS_STORAGE_KEY);

    if (!storedBookmarks) {
      return initialBookmarks;
    }

    try {
      return JSON.parse(storedBookmarks) as Bookmark[];
    } catch {
      return initialBookmarks;
    }
  });
  const [isFormOpen, setIsFormOpen] = useState(false);
  const [editingBookmark, setEditingBookmark] = useState<Bookmark | null>(null);

  useEffect(() => {
    window.localStorage.setItem(
      BOOKMARKS_STORAGE_KEY,
      JSON.stringify(bookmarks),
    );
  }, [bookmarks]);

  const handleAddBookmark = () => {
    setEditingBookmark(null);
    setIsFormOpen(true);
  };

  const handleEditBookmark = (bookmark: Bookmark) => {
    setEditingBookmark(bookmark);
    setIsFormOpen(true);
  };

  const handleCloseForm = () => {
    setEditingBookmark(null);
    setIsFormOpen(false);
  };

  const handleSaveBookmark = (values: BookmarkFormValues) => {
    const now = formatDate(new Date());
    const normalizedBookmark = {
      title: values.title.trim(),
      url: values.url.trim(),
      description: values.description.trim(),
      tags: values.tags
        .split(",")
        .map((tag) => tag.trim())
        .filter(Boolean),
      icon: values.icon.trim().toUpperCase(),
    };

    if (editingBookmark) {
      setBookmarks((currentBookmarks) =>
        currentBookmarks.map((bookmark) =>
          bookmark.id === editingBookmark.id
            ? {
                ...bookmark,
                ...normalizedBookmark,
                updatedAt: now,
              }
            : bookmark,
        ),
      );
    } else {
      setBookmarks((currentBookmarks) => [
        {
          id: Date.now(),
          views: 0,
          createdAt: now,
          updatedAt: now,
          ...normalizedBookmark,
        },
        ...currentBookmarks,
      ]);
    }

    handleCloseForm();
  };

  const handleDeleteBookmark = () => {
    if (!editingBookmark) {
      return;
    }

    setBookmarks((currentBookmarks) =>
      currentBookmarks.filter((bookmark) => bookmark.id !== editingBookmark.id),
    );
    handleCloseForm();
  };

  return (
    <div className="flex h-screen bg-teal-50 text-gray-900">
      <Sidebar />

      <div className="flex flex-col flex-1 overflow-hidden">
        <Navbar onAddBookmark={handleAddBookmark} />
        <HeroSection
          bookmarks={bookmarks}
          onEditBookmark={handleEditBookmark}
        />
        <Footer />
      </div>

      {isFormOpen ? (
        editingBookmark ? (
          <EditBookmark
            bookmark={editingBookmark}
            onCancel={handleCloseForm}
            onSave={handleSaveBookmark}
            onDelete={handleDeleteBookmark}
          />
        ) : (
          <AddBookmark onCancel={handleCloseForm} onSave={handleSaveBookmark} />
        )
      ) : null}
    </div>
  );
}
