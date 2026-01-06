import { useEffect, useState } from "react";
import Header from "./components/Header";
import Actions from "./features/applications/Actions";
import Applications from "./features/applications/Applications";
import { getItem, setItem } from "./lib/storage";
import type { Application } from "./types/Application";

const STORAGE_KEY = "applications";

const loadApplications = (): Application[] => {
  try {
    const raw = getItem(STORAGE_KEY);
    if (!raw) return [];
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) ? (parsed as Application[]) : [];
  } catch {
    return [];
  }
};

const App = () => {
  const [applications, setApplications] =
    useState<Application[]>(loadApplications());
  const [selectedFilter, setSelectedFilter] = useState<string>("all");

  useEffect(() => {
    try {
      setItem(STORAGE_KEY, JSON.stringify(applications));
    } catch {
      console.error("Failed to save applications to storage");
    }
  }, [applications]);

  const handleAddApplication = (application: Application) => {
    setApplications((prevApplications) => [...prevApplications, application]);
  };

  const handleDeleteApplication = (id: string) => {
    if (
      confirm(
        `Are you sure you want to delete this application? This action cannot be undone.`,
      )
    ) {
      setApplications((prevApplications) =>
        prevApplications.filter((application) => application.id !== id),
      );
    }
  };

  const handleUpdateApplication = (application: Application) => {
    setApplications((prevApplications) =>
      prevApplications.map((prevApplication) =>
        prevApplication.id === application.id ? application : prevApplication,
      ),
    );
  };

  const handleSelectFilter = (filter: string) => {
    setSelectedFilter(filter);
  };

  return (
    <div className="h-screen bg-gray-200" role="App">
      <div className="mx-auto flex w-7/8 flex-col justify-center gap-6 md:w-2/3">
        <Header />
        <Actions
          onAddApplication={handleAddApplication}
          selectedFilter={selectedFilter}
          onSelectFilter={handleSelectFilter}
        />
        <Applications
          applications={
            selectedFilter === "all"
              ? applications
              : applications.filter(
                  (application) => application.status === selectedFilter,
                )
          }
          onDeleteApplication={handleDeleteApplication}
          onUpdateApplication={handleUpdateApplication}
        />
      </div>
    </div>
  );
};

export default App;
