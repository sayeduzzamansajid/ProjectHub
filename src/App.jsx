import { useState } from 'react';
import Footer from './components/Footer';
import Header from './components/Header';
import ProjectControls from './components/ProjectControls';
import ProjectForm from './components/ProjectForm';
import ProjectList from './components/ProjectList';
import ProjectSummary from './components/ProjectSummary';
import { initialProjects } from './data/initialProjects';

export default function App() {
  const [projects, setProjects] = useState(initialProjects);
  const [editingProject, setEditingProject] = useState(null);

  const [searchQuery, setSearchQuery] = useState('');
  const [filterCategory, setFilterCategory] = useState('ALL');
  const [filterStatus, setFilterStatus] = useState('ALL');
  const [sortBy, setSortBy] = useState('default');
  const [filterFavorite, setFilterFavorite] = useState(false);

  function handleSaveProject(projectData) {
    if (editingProject) {
      setProjects((prev) =>
        prev.map((project) =>
          project.id === editingProject.id
            ? { ...project, ...projectData }
            : project
        )
      );
      setEditingProject(null);
    } else {
      const newProject = {
        id: Date.now(),
        ...projectData,
        quantity: 1,
        status: 'Pending',
        isFavorite: false,
      };
      setProjects((prev) => [newProject, ...prev]);
    }
  }

  function handleDeleteProject(id) {
    setProjects((prev) => prev.filter((project) => project.id !== id));
    if (editingProject && editingProject.id === id) {
      setEditingProject(null);
    }
  }

  function handleToggleFavorite(id) {
    setProjects((prev) =>
      prev.map((project) =>
        project.id === id
          ? { ...project, isFavorite: !project.isFavorite }
          : project
      )
    );
  }

  function handleToggleStatus(id) {
    setProjects((prev) =>
      prev.map((project) =>
        project.id === id
          ? {
              ...project,
              status: project.status === 'Completed' ? 'Pending' : 'Completed',
            }
          : project
      )
    );
  }

  function handleChangeQuantity(id, delta) {
    setProjects((prev) =>
      prev.map((project) =>
        project.id === id
          ? { ...project, quantity: Math.max(1, project.quantity + delta) }
          : project
      )
    );
  }

  function handleResetFilters() {
    setSearchQuery('');
    setFilterCategory('ALL');
    setFilterStatus('ALL');
    setSortBy('default');
    setFilterFavorite(false);
  }

  // Derived Summary Metrics
  const totalProjects = projects.length;
  const pendingProjects = projects.filter((p) => p.status === 'Pending').length;
  const completedProjects = projects.filter(
    (p) => p.status === 'Completed'
  ).length;
  const totalBudget = projects.reduce(
    (sum, p) => sum + p.budget * p.quantity,
    0
  );

  // Combined Search, Filter, and Sort
  const filteredProjects = projects
    .filter((project) => {
      const matchesSearch = project.name
        .toLowerCase()
        .includes(searchQuery.trim().toLowerCase());
      const matchesCategory =
        filterCategory === 'ALL' || project.category === filterCategory;
      const matchesStatus =
        filterStatus === 'ALL' || project.status === filterStatus;
      const matchesFavorite = !filterFavorite || project.isFavorite;

      return (
        matchesSearch && matchesCategory && matchesStatus && matchesFavorite
      );
    })
    .sort((a, b) => {
      if (sortBy === 'name-asc') {
        return a.name.localeCompare(b.name);
      }
      if (sortBy === 'name-desc') {
        return b.name.localeCompare(a.name);
      }
      if (sortBy === 'budget-asc') {
        return a.budget * a.quantity - b.budget * b.quantity;
      }
      if (sortBy === 'budget-desc') {
        return b.budget * b.quantity - a.budget * a.quantity;
      }
      return 0;
    });

  return (
    <div className="min-h-screen flex flex-col bg-[#09090b] text-zinc-100">
      <Header />

      <main className="flex-1 max-w-7xl w-full mx-auto px-4 sm:px-6 lg:px-8 py-6 sm:py-8 space-y-6 sm:space-y-8">
        <ProjectSummary
          totalProjects={totalProjects}
          pendingProjects={pendingProjects}
          completedProjects={completedProjects}
          totalBudget={totalBudget}
        />

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 sm:gap-8 items-start">
          <ProjectForm
            key={editingProject ? editingProject.id : 'new'}
            editingProject={editingProject}
            onSaveProject={handleSaveProject}
            onCancelEdit={() => setEditingProject(null)}
          />

          <section className="lg:col-span-8 w-full space-y-4 sm:space-y-6">
            <ProjectControls
              searchQuery={searchQuery}
              onSearchChange={setSearchQuery}
              filterCategory={filterCategory}
              onCategoryChange={setFilterCategory}
              filterStatus={filterStatus}
              onStatusChange={setFilterStatus}
              sortBy={sortBy}
              onSortChange={setSortBy}
              filterFavorite={filterFavorite}
              onToggleFavoriteFilter={() => setFilterFavorite((prev) => !prev)}
              onResetFilters={handleResetFilters}
              displayedCount={filteredProjects.length}
              totalCount={projects.length}
            />

            <ProjectList
              projects={filteredProjects}
              onToggleFavorite={handleToggleFavorite}
              onEdit={setEditingProject}
              onDelete={handleDeleteProject}
              onChangeQuantity={handleChangeQuantity}
              onToggleStatus={handleToggleStatus}
              onResetFilters={handleResetFilters}
            />
          </section>
        </div>
      </main>

      <Footer />
    </div>
  );
}
