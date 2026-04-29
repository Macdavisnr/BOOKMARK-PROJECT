import type { Bookmark } from "../../types";
import AddBookmark, { type BookmarkFormValues } from "./+AddBookmark";

type EditBookmarkProps = {
  bookmark?: Bookmark | null;
  onCancel: () => void;
  onSave: (data: BookmarkFormValues) => void;
  onDelete: () => void;
};

const EditBookmark = ({
  bookmark,
  onCancel,
  onSave,
  onDelete,
}: EditBookmarkProps) => {
  if (!bookmark) {
    return (
      <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/40 px-4 py-8">
        <div className="w-full max-w-md rounded-2xl bg-white p-6 shadow-2xl">
          <h2 className="text-xl font-semibold text-gray-900">
            Bookmark not found
          </h2>
          <p className="mt-2 text-sm text-gray-600">
            This bookmark record could not be loaded for editing.
          </p>
          <div className="mt-6 flex justify-end">
            <button
              type="button"
              onClick={onCancel}
              className="rounded-lg border border-gray-300 px-4 py-2 text-gray-700 transition hover:border-gray-400"
            >
              Back
            </button>
          </div>
        </div>
      </div>
    );
  }

  return (
    <AddBookmark
      initialValues={bookmark}
      onCancel={onCancel}
      onSave={onSave}
      onDelete={onDelete}
    />
  );
};

export default EditBookmark;
