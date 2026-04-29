import type { Bookmark } from "../types";

interface Props {
  bookmark: Bookmark;
  onEdit: (bookmark: Bookmark) => void;
}

const BookmarkCard = ({ bookmark, onEdit }: Props) => {
  return (
    <div className="flex flex-col gap-4 rounded-xl bg-white p-5 shadow-sm transition duration-200 hover:-translate-y-[5px] hover:shadow-md">
      <div className="flex justify-between">
        <div className="flex gap-3">
          <div className="flex h-12 w-12 items-center justify-center rounded-lg bg-gray-300">
            {bookmark.icon}
          </div>

          <div>
            <h3 className="font-semibold">{bookmark.title}</h3>
            <span className="text-sm text-gray-500">{bookmark.url}</span>
          </div>
        </div>

        <button
          onClick={() => onEdit(bookmark)}
          className="rounded-lg p-1.5 text-gray-600 transition hover:bg-gray-100 hover:text-teal-700"
          aria-label="Edit bookmark"
        >
          <svg
            xmlns="http://www.w3.org/2000/svg"
            viewBox="0 0 16 16"
            fill="currentColor"
            className="h-5 w-5"
            aria-hidden="true"
          >
            <path d="M8 2.75a1.25 1.25 0 1 1 0 2.5 1.25 1.25 0 0 1 0-2.5ZM8 6.75a1.25 1.25 0 1 1 0 2.5 1.25 1.25 0 0 1 0-2.5ZM8 10.75a1.25 1.25 0 1 1 0 2.5 1.25 1.25 0 0 1 0-2.5Z" />
          </svg>
        </button>
      </div>

      <div className="h-px w-full bg-gray-200" />

      <p className="text-sm text-gray-600">{bookmark.description}</p>

      <div className="h-px w-full bg-gray-200" />

      <div className="flex flex-wrap justify-between gap-2">
        {bookmark.tags.map((tag, index) => (
          <span
            key={index}
            className="rounded-full bg-teal-50 px-2 py-1 text-xs text-teal-700"
          >
            {tag}
          </span>
        ))}
      </div>

      <div className="mt-auto flex justify-between text-xs text-gray-500">
        <div className="flex flex-1 flex-wrap items-center justify-between gap-3 pr-3">
          <span className="flex items-center gap-1">
            <svg
              xmlns="http://www.w3.org/2000/svg"
              viewBox="0 0 16 16"
              fill="currentColor"
              className="h-4 w-4"
              aria-hidden="true"
            >
              <path d="M1.5 8s2.5-4.5 6.5-4.5S14.5 8 14.5 8s-2.5 4.5-6.5 4.5S1.5 8 1.5 8Zm6.5 2.75A2.75 2.75 0 1 0 8 5.25a2.75 2.75 0 0 0 0 5.5Z" />
            </svg>
            {bookmark.views}
          </span>
          <span className="flex items-center gap-1">
            <svg
              xmlns="http://www.w3.org/2000/svg"
              viewBox="0 0 16 16"
              fill="currentColor"
              className="h-4 w-4"
              aria-hidden="true"
            >
              <path
                fillRule="evenodd"
                clipRule="evenodd"
                d="M4.75 1a.75.75 0 0 1 .75.75V2h5V1.75a.75.75 0 0 1 1.5 0V2h.25A1.75 1.75 0 0 1 14 3.75v8.5A1.75 1.75 0 0 1 12.25 14h-8.5A1.75 1.75 0 0 1 2 12.25v-8.5A1.75 1.75 0 0 1 3.75 2H4V1.75A.75.75 0 0 1 4.75 1ZM3.5 6v6.25c0 .138.112.25.25.25h8.5a.25.25 0 0 0 .25-.25V6h-9Z"
              />
            </svg>
            {bookmark.createdAt}
          </span>
          <span className="flex items-center gap-1">
            <svg
              xmlns="http://www.w3.org/2000/svg"
              viewBox="0 0 16 16"
              fill="currentColor"
              className="h-4 w-4"
              aria-hidden="true"
            >
              <path
                fillRule="evenodd"
                clipRule="evenodd"
                d="M2.5 3.75A1.75 1.75 0 0 1 4.25 2h7.5A1.75 1.75 0 0 1 13.5 3.75v8.5A1.75 1.75 0 0 1 11.75 14h-7.5A1.75 1.75 0 0 1 2.5 12.25v-8.5Zm1.75-.25a.25.25 0 0 0-.25.25V5h8V3.75a.25.25 0 0 0-.25-.25h-7.5ZM12 6.5H4v5.75c0 .138.112.25.25.25h7.5a.25.25 0 0 0 .25-.25V6.5Z"
              />
            </svg>
            {bookmark.updatedAt}
          </span>
        </div>
        <button aria-label="Pin bookmark">
          <svg
            xmlns="http://www.w3.org/2000/svg"
            viewBox="0 0 16 16"
            fill="currentColor"
            className="h-4 w-4"
            aria-hidden="true"
          >
            <path d="M4.75 2.5a.75.75 0 0 0 0 1.5h.536l.833 2.5-2.339 2.34A.75.75 0 0 0 4.31 10.5h2.94v2.75a.75.75 0 0 0 1.5 0V10.5h2.94a.75.75 0 0 0 .53-1.28L9.88 6.5l.833-2.5h.537a.75.75 0 0 0 0-1.5h-6.5Z" />
          </svg>
        </button>
      </div>
    </div>
  );
};

export default BookmarkCard;
