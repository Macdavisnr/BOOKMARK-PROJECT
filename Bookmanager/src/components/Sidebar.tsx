const Sidebar = () => {
  return (
    <aside className="flex h-screen 'w-65' flex-col overflow-y-auto border-r border-gray-200 bg-white p-5">
      <div className="sticky top-0 mt-2 flex items-center gap-2 bg-white py-2">
        <div className="rounded-md bg-teal-700 p-2 text-white">
          <svg
            xmlns="http://www.w3.org/2000/svg"
            viewBox="0 0 16 16"
            fill="currentColor"
            className="w-4 h-4"
          >
            <path
              fillRule="evenodd"
              clipRule="evenodd"
              d="M4 2a2 2 0 0 0-2 2v8a2 2 0 0 0 2 2h8a2 2 0 0 0 2-2V4a2 2 0 0 0-2-2H4Zm1 2.25a.75.75 0 0 1 .75-.75h4.5a.75.75 0 0 1 .75.75v6a.75.75 0 0 1-1.28.53L8 9.06l-1.72 1.72A.75.75 0 0 1 5 10.25v-6Z"
            />
          </svg>
        </div>
        <span className="text-lg font-semibold">Bookmark Manager</span>
      </div>

      <nav className="mt-6 flex flex-col gap-2">
        <a className="cursor-pointer rounded-lg bg-teal-50 px-3 py-4 text-teal-700 transition duration-200 hover:-translate-y-[5px] hover:shadow-md">
          <svg
            xmlns="http://www.w3.org/2000/svg"
            viewBox="0 0 16 16"
            fill="currentColor"
            className="w-4 h-4"
          >
            <path d="M8.543 2.232a.75.75 0 0 0-1.085 0l-5.25 5.5A.75.75 0 0 0 2.75 9H4v4a1 1 0 0 0 1 1h1a1 1 0 0 0 1-1v-1a1 1 0 1 1 2 0v1a1 1 0 0 0 1 1h1a1 1 0 0 0 1-1V9h1.25a.75.75 0 0 0 .543-1.268l-5.25-5.5Z" />
          </svg>{" "}
          Home
        </a>

        <a className="cursor-pointer rounded-lg px-3 py-4 text-gray-700 hover:bg-gray-100 transition duration-200 hover:-translate-y-[5px] hover:shadow-md">
          <svg
            xmlns="http://www.w3.org/2000/svg"
            viewBox="0 0 16 16"
            fill="currentColor"
            className="w-4 h-4"
          >
            <path d="M2 3a1 1 0 0 1 1-1h10a1 1 0 0 1 1 1v1a1 1 0 0 1-1 1H3a1 1 0 0 1-1-1V3Z" />
            <path
              fillRule="evenodd"
              clipRule="evenodd"
              d="M13 6H3v6a2 2 0 0 0 2 2h6a2 2 0 0 0 2-2V6ZM8.75 7.75a.75.75 0 0 0-1.5 0v2.69L6.03 9.22a.75.75 0 0 0-1.06 1.06l2.5 2.5a.75.75 0 0 0 1.06 0l2.5-2.5a.75.75 0 1 0-1.06-1.06l-1.22 1.22V7.75Z"
            />
          </svg>
          Archived
        </a>
      </nav>

      <div className="mt-6">
        <h4 className="mb-3 text-xs text-gray-500">TAGS</h4>

        <ul className="flex flex-col gap-2 ">
          {[
            "AI",
            "Community",
            "Compatibility",
            "CSS",
            "Design",
            "Framework",
            "Git",
            "HTML",
            "JavaScript",
            "Layout",
            "Learning",
            "Performance",
            "Practice",
            "Reference",
            "Tips",
            "Tools",
            "Tutorial",
          ].map((tag, index) => (
            <li key={index} className="flex items-center gap-2 text-sm">
              <input type="checkbox" />
              <span>{tag}</span>
              <span className="ml-auto rounded-full bg-gray-200 px-2 py-0.5 text-xs">
                {index + 1}
              </span>
            </li>
          ))}
        </ul>
      </div>
    </aside>
  );
};

export default Sidebar;
