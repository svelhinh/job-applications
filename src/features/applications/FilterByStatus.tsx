import { Label } from "@/components/ui/label";
import {
  Select,
  SelectContent,
  SelectGroup,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { applicationStatuses } from "@/globals";

interface Props {
  selectedFilter: string;
  onSelectFilter: (filter: string) => void;
}

const FilterByStatus = ({ selectedFilter, onSelectFilter }: Props) => {
  return (
    <div className="flex items-end justify-start" role="filter-by-status">
      <div className="flex w-full items-center gap-4 md:flex-col md:items-start md:gap-2">
        <Label className="shrink-0 text-lg md:text-sm">Filter by status</Label>
        <Select value={selectedFilter} onValueChange={onSelectFilter}>
          <SelectTrigger className="w-full bg-white md:w-32">
            <SelectValue />
          </SelectTrigger>
          <SelectContent>
            <SelectGroup>
              <SelectItem value="all">All</SelectItem>
              {applicationStatuses.map((status) => (
                <SelectItem key={status.value} value={status.value}>
                  {status.label}
                </SelectItem>
              ))}
            </SelectGroup>
          </SelectContent>
        </Select>
      </div>
    </div>
  );
};

export default FilterByStatus;
