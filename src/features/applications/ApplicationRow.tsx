import StatusDropdown from "@/components/StatusDropdown";
import { Button } from "@/components/ui/button";
import { TableCell, TableRow } from "@/components/ui/table";
import { applicationStatuses } from "@/globals";
import type { Application } from "@/types/Application";
import { useState } from "react";

interface Props {
  application: Application;
  onDeleteApplication?: (id: string) => void;
  onUpdateApplication?: (application: Application) => void;
}

const ApplicationRow = ({
  application,
  onDeleteApplication = () => {},
  onUpdateApplication = () => {},
}: Props) => {
  const [isEditing, setIsEditing] = useState(false);

  const applicationStatus = applicationStatuses.find(
    (status) => status.value === application.status,
  );

  return (
    <TableRow key={application.id}>
      <TableCell className="w-1/4">{application.company}</TableCell>
      <TableCell className="w-1/4">{application.role}</TableCell>
      <TableCell className="w-1/4">
        {isEditing ? (
          <StatusDropdown
            value={application.status}
            open={isEditing}
            onChange={(status) => {
              onUpdateApplication({ ...application, status });
              setIsEditing(false);
            }}
          />
        ) : (
          <span
            className={`${applicationStatus?.tagColor} cursor-pointer rounded-sm px-2 py-1 text-sm text-white`}
            onClick={() => {
              setIsEditing(true);
            }}
          >
            {applicationStatus?.label}
          </span>
        )}
      </TableCell>
      <TableCell className="w-1/4">
        <div className="flex items-center justify-center gap-2">
          <Button
            variant="outline"
            className="cursor-pointer text-red-500 hover:text-red-500/80"
            onClick={() => onDeleteApplication(application.id)}
          >
            Delete
          </Button>
        </div>
      </TableCell>
    </TableRow>
  );
};

export default ApplicationRow;
