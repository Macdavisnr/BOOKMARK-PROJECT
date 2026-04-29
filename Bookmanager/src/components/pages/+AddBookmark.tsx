import { useEffect, useState } from "react";
import type { ChangeEvent, FormEvent } from "react";
import type { Bookmark } from "../../types";

export type BookmarkFormValues = {
  title: string;
  url: string;
  description: string;
  tags: string;
  icon: string;
};

type AddBookmarkProps = {
  initialValues?: Bookmark | null;
  onCancel: () => void;
  onSave: (values: BookmarkFormValues) => void;
  onDelete?: () => void;
};

const emptyValues: BookmarkFormValues = {
  title: "",
  url: "",
  description: "",
  tags: "",
  icon: "",
};

const AddBookmark = ({
  initialValues,
  onCancel,
  onSave,
  onDelete,
}: AddBookmarkProps) => {
  const [formValues, setFormValues] = useState<BookmarkFormValues>(emptyValues);

  useEffect(() => {
    if (!initialValues) {
      setFormValues(emptyValues);
      return;
    }

    setFormValues({
      title: initialValues.title,
      url: initialValues.url,
      description: initialValues.description,
      tags: initialValues.tags.join(", "),
      icon: initialValues.icon,
    });
  }, [initialValues]);

  const handleChange = (
    event: ChangeEvent<HTMLInputElement | HTMLTextAreaElement>,
  ) => {
    const { name, value } = event.target;

    setFormValues((currentValues) => ({
      ...currentValues,
      [name]: value,
    }));
  };

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    onSave(formValues);
  };

  const isEditing = Boolean(initialValues);

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/40 px-4 py-8">
      <div className="w-full max-w-2xl rounded-2xl bg-white p-6 shadow-2xl">
        <div className="mb-6 flex items-start justify-between gap-4">
          <div>
            <h2 className="text-2xl font-semibold text-gray-900">
              {isEditing ? "Update bookmark" : "Add a new bookmark"}
            </h2>
            <p className="mt-1 text-sm text-gray-500">
              Fill in the details below and save your bookmark card.
            </p>
          </div>

          <button
            type="button"
            onClick={onCancel}
            className="rounded-lg border border-gray-200 px-3 py-2 text-sm text-gray-600 transition hover:border-gray-300 hover:text-gray-900"
          >
            Close
          </button>
        </div>

        <form className="space-y-4" onSubmit={handleSubmit}>
          <div className="grid gap-4 md:grid-cols-2">
            <label className="flex flex-col gap-2 text-sm text-gray-700">
              Title
              <input
                required
                name="title"
                value={formValues.title}
                onChange={handleChange}
                className="rounded-lg border border-gray-300 px-3 py-2 outline-none transition focus:border-teal-700"
                placeholder="Frontend Mentor"
              />
            </label>

            <label className="flex flex-col gap-2 text-sm text-gray-700">
              URL
              <input
                required
                name="url"
                value={formValues.url}
                onChange={handleChange}
                className="rounded-lg border border-gray-300 px-3 py-2 outline-none transition focus:border-teal-700"
                placeholder="frontendmentor.io"
              />
            </label>
          </div>

          <label className="flex flex-col gap-2 text-sm text-gray-700">
            Description
            <textarea
              required
              name="description"
              value={formValues.description}
              onChange={handleChange}
              rows={4}
              className="rounded-lg border border-gray-300 px-3 py-2 outline-none transition focus:border-teal-700"
              placeholder="Short description of the bookmark"
            />
          </label>

          <div className="grid gap-4 md:grid-cols-2">
            <label className="flex flex-col gap-2 text-sm text-gray-700">
              Tags
              <input
                required
                name="tags"
                value={formValues.tags}
                onChange={handleChange}
                className="rounded-lg border border-gray-300 px-3 py-2 outline-none transition focus:border-teal-700"
                placeholder="Practice, Learning, Community"
              />
            </label>

            <label className="flex flex-col gap-2 text-sm text-gray-700">
              Icon
              <input
                required
                name="icon"
                value={formValues.icon}
                onChange={handleChange}
                maxLength={3}
                className="rounded-lg border border-gray-300 px-3 py-2 uppercase outline-none transition focus:border-teal-700"
                placeholder="FM"
              />
            </label>
          </div>

          <div className="flex flex-col gap-3 pt-4 sm:flex-row sm:items-center sm:justify-between">
            <div>
              {isEditing && onDelete ? (
                <button
                  type="button"
                  onClick={onDelete}
                  className="rounded-lg border border-red-300 px-4 py-2 text-red-600 transition hover:border-red-400 hover:bg-red-50"
                >
                  Delete Bookmark
                </button>
              ) : null}
            </div>

            <div className="flex justify-end gap-3">
              <button
                type="button"
                onClick={onCancel}
                className="rounded-lg border border-gray-300 px-4 py-2 text-gray-700 transition hover:border-gray-400"
              >
                Cancel
              </button>
              <button
                type="submit"
                className="rounded-lg bg-teal-700 px-4 py-2 text-white transition hover:bg-teal-800"
              >
                {isEditing ? "Save Bookmark" : "Save Bookmark"}
              </button>
            </div>
          </div>
        </form>
      </div>
    </div>
  );
};

export default AddBookmark;
