import type { Application } from "@/types/Application";
import AddApplication from "./AddApplication";
import FilterByStatus from "./FilterByStatus";

interface Props {
  onAddApplication: (application: Application) => void;
  selectedFilter: string;
  onSelectFilter: (filter: string) => void;
}

const Actions = ({
  onAddApplication,
  selectedFilter,
  onSelectFilter,
}: Props) => {
  return (
    <div className="flex flex-col justify-between gap-4 md:flex-row">
      <AddApplication onAddApplication={onAddApplication} />
      <FilterByStatus
        selectedFilter={selectedFilter}
        onSelectFilter={onSelectFilter}
      />
    </div>
  );
};

export default Actions;
