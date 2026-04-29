import { useEffect, useState } from "react";
import type { ChangeEvent } from "react";

type NavbarProps = {
  onAddBookmark: () => void;
};

const Navbar = ({ onAddBookmark }: NavbarProps) => {
  const [avatarUrl, setAvatarUrl] = useState<string | null>(null);

  useEffect(() => {
    return () => {
      if (avatarUrl) {
        URL.revokeObjectURL(avatarUrl);
      }
    };
  }, [avatarUrl]);

  const handleAvatarChange = (event: ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];

    if (!file) {
      return;
    }

    setAvatarUrl((currentUrl) => {
      if (currentUrl) {
        URL.revokeObjectURL(currentUrl);
      }

      return URL.createObjectURL(file);
    });
  };

  return (
    <header className="sticky top-0 flex flex-col justify-between gap-3 border-b border-gray-200 bg-white px-6 py-4 md:flex-row md:items-center">
      <div className="relative w-full md:w-[320px]">
        <svg
          xmlns="http://www.w3.org/2000/svg"
          viewBox="0 0 16 16"
          fill="currentColor"
          className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-gray-400"
          aria-hidden="true"
        >
          <path
            fillRule="evenodd"
            clipRule="evenodd"
            d="M9.965 11.026a5 5 0 1 1 1.06-1.06l2.755 2.754a.75.75 0 1 1-1.06 1.06l-2.755-2.754ZM10.5 7a3.5 3.5 0 1 1-7 0 3.5 3.5 0 0 1 7 0Z"
          />
        </svg>
        <input
          className="w-full rounded-lg border px-3 py-2 pl-9"
          placeholder="Search by title..."
        />
      </div>

      <div className="flex w-full items-center justify-between gap-4 md:w-auto ">
        <button
          onClick={onAddBookmark}
          className="rounded-lg bg-teal-700 px-4 py-2 text-white transition duration-200 hover:-translate-y-[5px] hover:shadow-md"
        >
          + Add Bookmark
        </button>
        <label htmlFor="avatar-upload" className="cursor-pointer">
          <input
            id="avatar-upload"
            type="file"
            accept="image/*"
            className="hidden"
            onChange={handleAvatarChange}
          />

          {avatarUrl ? (
            <img
              src={avatarUrl}
              alt="Profile avatar preview"
              className="h-10 w-10 rounded-full object-cover"
            />
          ) : (
            <div className="flex h-10 w-10 items-center justify-center rounded-full bg-gray-300 text-xs font-semibold text-gray-500">
              Img
            </div>
          )}
        </label>
      </div>
    </header>
  );
};

export default Navbar;
