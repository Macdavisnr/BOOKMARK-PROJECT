import type { Bookmark } from "../types";
import BookmarkCard from "./BookmarkCard";

type HeroSectionProps = {
  bookmarks: Bookmark[];
  onEditBookmark: (bookmark: Bookmark) => void;
};

const HeroSection = ({ bookmarks, onEditBookmark }: HeroSectionProps) => {
  return (
    <div className="h-full overflow-y-auto p-6">
      <div className="mb-6 flex flex-col items-center justify-between gap-3 md:flex-row">
        <h1 className="text-2xl font-semibold">All bookmarks</h1>
        <button className="rounded-lg border px-3 py-2 transition duration-200 hover:-translate-y-[5px] hover:shadow-md">
          ⇅ Sort by
        </button>
      </div>

      <div className="grid grid-cols-1 gap-6 md:grid-cols-2 xl:grid-cols-3">
        {bookmarks.map((bookmark) => (
          <BookmarkCard
            key={bookmark.id}
            bookmark={bookmark}
            onEdit={onEditBookmark}
          />
        ))}
      </div>
    </div>
  );
};

export default HeroSection;
