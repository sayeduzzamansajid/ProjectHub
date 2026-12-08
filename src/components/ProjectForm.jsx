import { useState } from 'react';

const EMPTY_FORM = {
  name: '',
  clientName: '',
  url: '',
  category: '',
  budget: '',
};

function isValidUrl(value) {
  try {
    const parsed = new URL(value.trim());
    return parsed.protocol === 'http:' || parsed.protocol === 'https:';
  } catch {
    return false;
  }
}

function ErrorMessage({ message }) {
  if (!message) return null;
  return (
    <p className="text-[11px] text-rose-400 mt-1 flex items-center gap-1">
      <svg
        className="w-3.5 h-3.5 shrink-0"
        fill="none"
        stroke="currentColor"
        viewBox="0 0 24 24"
      >
        <path
          strokeLinecap="round"
          strokeLinejoin="round"
          strokeWidth="2"
          d="M12 8v4m0 4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z"
        />
      </svg>
      <span>{message}</span>
    </p>
  );
}

export default function ProjectForm({
  editingProject,
  onSaveProject,
  onCancelEdit,
}) {
  const [formData, setFormData] = useState(
    editingProject
      ? {
          name: editingProject.name,
          clientName: editingProject.clientName,
          url: editingProject.url,
          category: editingProject.category,
          budget: String(editingProject.budget),
        }
      : EMPTY_FORM
  );
  const [errors, setErrors] = useState({});

  const isEditing = Boolean(editingProject);

  function handleChange(e) {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
    if (errors[name]) {
      setErrors((prev) => ({ ...prev, [name]: '' }));
    }
  }

  function validate() {
    const nextErrors = {};

    if (!formData.name.trim()) {
      nextErrors.name = 'Project name is required.';
    }
    if (!formData.clientName.trim()) {
      nextErrors.clientName = 'Client name is required.';
    }
    if (!formData.url.trim()) {
      nextErrors.url = 'Project URL is required.';
    } else if (!isValidUrl(formData.url)) {
      nextErrors.url = 'Please enter a valid URL (e.g. https://example.com).';
    }
    if (!formData.category) {
      nextErrors.category = 'Please select a category.';
    }
    const numericBudget = Number(formData.budget);
    if (formData.budget === '' || Number.isNaN(numericBudget) || numericBudget <= 0) {
      nextErrors.budget = 'Budget must be a positive number.';
    }

    return nextErrors;
  }

  function handleSubmit(e) {
    e.preventDefault();
    const validationErrors = validate();
    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
      return;
    }

    onSaveProject({
      name: formData.name.trim(),
      clientName: formData.clientName.trim(),
      url: formData.url.trim(),
      category: formData.category,
      budget: Number(formData.budget),
    });

    setFormData(EMPTY_FORM);
    setErrors({});
  }

  function handleClear() {
    setFormData(EMPTY_FORM);
    setErrors({});
  }

  function handleCancelEdit() {
    setFormData(EMPTY_FORM);
    setErrors({});
    onCancelEdit();
  }

  return (
    <aside className="lg:col-span-4 w-full lg:sticky lg:top-20">
      <div className="bg-[#121215] border border-zinc-800 rounded-2xl p-5 sm:p-6 shadow-xl">
        {/* Form Header */}
        <div className="flex items-center justify-between pb-4 border-b border-zinc-800/80 mb-5">
          <div>
            <div className="flex items-center gap-2">
              <span className="w-2 h-2 rounded-full bg-blue-500"></span>
              <h3 className="text-sm sm:text-base font-bold text-white uppercase tracking-tight">
                {isEditing ? 'Edit Project' : 'Create Project'}
              </h3>
            </div>
            <p className="text-xs text-zinc-400 mt-0.5">
              {isEditing
                ? 'Update project details below'
                : 'Enter details to add a new project'}
            </p>
          </div>

          <span className="text-[10px] font-semibold uppercase tracking-wider px-2 py-0.5 rounded-md bg-zinc-800 text-zinc-300 border border-zinc-700">
            {isEditing ? 'Editing' : 'New Entry'}
          </span>
        </div>

        {/* Form Fields */}
        <form onSubmit={handleSubmit} noValidate className="space-y-3.5 sm:space-y-4">
          {/* 1. Project Name */}
          <div>
            <label
              htmlFor="projectName"
              className="block text-xs font-medium text-zinc-300 mb-1"
            >
              Project Name <span className="text-rose-400">*</span>
            </label>
            <input
              type="text"
              id="projectName"
              name="name"
              value={formData.name}
              onChange={handleChange}
              placeholder="e.g. NextGen SaaS Dashboard"
              className={`w-full px-3 py-2 sm:py-2.5 text-xs bg-zinc-950 border ${
                errors.name ? 'border-rose-500/80' : 'border-zinc-800'
              } rounded-xl text-zinc-100 placeholder-zinc-500 focus:outline-none focus:border-zinc-500 focus:ring-1 focus:ring-zinc-400/20 transition-all`}
            />
            <ErrorMessage message={errors.name} />
          </div>

          {/* 2. Client Name */}
          <div>
            <label
              htmlFor="clientName"
              className="block text-xs font-medium text-zinc-300 mb-1"
            >
              Client Name <span className="text-rose-400">*</span>
            </label>
            <input
              type="text"
              id="clientName"
              name="clientName"
              value={formData.clientName}
              onChange={handleChange}
              placeholder="e.g. Acme Global Tech"
              className={`w-full px-3 py-2 sm:py-2.5 text-xs bg-zinc-950 border ${
                errors.clientName ? 'border-rose-500/80' : 'border-zinc-800'
              } rounded-xl text-zinc-100 placeholder-zinc-500 focus:outline-none focus:border-zinc-500 focus:ring-1 focus:ring-zinc-400/20 transition-all`}
            />
            <ErrorMessage message={errors.clientName} />
          </div>

          {/* 3. Project URL */}
          <div>
            <label
              htmlFor="projectUrl"
              className="block text-xs font-medium text-zinc-300 mb-1"
            >
              Project URL <span className="text-rose-400">*</span>
            </label>
            <input
              type="url"
              id="projectUrl"
              name="url"
              value={formData.url}
              onChange={handleChange}
              placeholder="https://client-project.com"
              className={`w-full px-3 py-2 sm:py-2.5 text-xs bg-zinc-950 border ${
                errors.url ? 'border-rose-500/80' : 'border-zinc-800'
              } rounded-xl text-zinc-100 placeholder-zinc-500 focus:outline-none focus:border-zinc-500 focus:ring-1 focus:ring-zinc-400/20 transition-all font-mono-code`}
            />
            <ErrorMessage message={errors.url} />
          </div>

          {/* 4. Category */}
          <div>
            <label
              htmlFor="category"
              className="block text-xs font-medium text-zinc-300 mb-1"
            >
              Category <span className="text-rose-400">*</span>
            </label>
            <div className="relative">
              <select
                id="category"
                name="category"
                value={formData.category}
                onChange={handleChange}
                className={`w-full px-3 py-2 sm:py-2.5 text-xs bg-zinc-950 border ${
                  errors.category ? 'border-rose-500/80' : 'border-zinc-800'
                } rounded-xl text-zinc-100 focus:outline-none focus:border-zinc-500 focus:ring-1 focus:ring-zinc-400/20 transition-all appearance-none cursor-pointer`}
              >
                <option value="" disabled>
                  Select category...
                </option>
                <option value="Web Development">Web Development</option>
                <option value="Mobile App">Mobile App</option>
                <option value="UI/UX Design">UI/UX Design</option>
                <option value="Cloud / DevOps">Cloud / DevOps</option>
                <option value="AI & ML">AI &amp; Machine Learning</option>
                <option value="Branding & Growth">Branding &amp; Growth</option>
              </select>
              <div className="pointer-events-none absolute inset-y-0 right-0 flex items-center px-3 text-zinc-400">
                <svg
                  className="w-4 h-4"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth="2"
                    d="M19 9l-7 7-7-7"
                  />
                </svg>
              </div>
            </div>
            <ErrorMessage message={errors.category} />
          </div>

          {/* 5. Budget */}
          <div>
            <label
              htmlFor="budget"
              className="block text-xs font-medium text-zinc-300 mb-1"
            >
              Unit Budget ($ USD) <span className="text-rose-400">*</span>
            </label>
            <div className="relative">
              <span className="absolute inset-y-0 left-0 flex items-center pl-3 text-zinc-500 font-mono-code text-xs">
                $
              </span>
              <input
                type="number"
                id="budget"
                name="budget"
                step="any"
                value={formData.budget}
                onChange={handleChange}
                placeholder="5000"
                className={`w-full pl-7 pr-3 py-2 sm:py-2.5 text-xs bg-zinc-950 border ${
                  errors.budget ? 'border-rose-500/80' : 'border-zinc-800'
                } rounded-xl text-zinc-100 placeholder-zinc-500 focus:outline-none focus:border-zinc-500 focus:ring-1 focus:ring-zinc-400/20 transition-all font-mono-code`}
              />
            </div>
            <ErrorMessage message={errors.budget} />
          </div>

          {/* Buttons */}
          <div className="pt-3 flex items-center gap-2.5">
            <button
              type="submit"
              className="flex-1 inline-flex items-center justify-center gap-1.5 px-4 py-2 sm:py-2.5 text-xs font-semibold rounded-xl bg-white hover:bg-zinc-200 text-zinc-950 shadow-sm active:scale-98 transition-all cursor-pointer"
            >
              <svg
                className="w-4 h-4"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth="2.5"
                  d="M12 4v16m8-8H4"
                />
              </svg>
              <span>{isEditing ? 'Update Project' : 'Add Project'}</span>
            </button>

            <button
              type="button"
              onClick={handleClear}
              className="px-3.5 py-2 sm:py-2.5 text-xs font-medium rounded-xl bg-zinc-900 border border-zinc-800 hover:bg-zinc-800 text-zinc-300 hover:text-white transition-all cursor-pointer"
            >
              Clear
            </button>
          </div>

          {/* Cancel Edit Mode Button */}
          {isEditing && (
            <button
              type="button"
              onClick={handleCancelEdit}
              className="w-full text-center text-xs text-zinc-400 hover:text-zinc-200 py-1 transition-colors cursor-pointer"
            >
              Cancel Edit Mode
            </button>
          )}
        </form>
      </div>
    </aside>
  );
}
