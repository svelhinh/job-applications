import { Card, CardContent } from "@/components/ui/card";
import {
  Table,
  TableBody,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import ApplicationRow from "./ApplicationRow";
import type { Application } from "@/types/Application";

interface Props {
  applications: Application[];
  onDeleteApplication?: (id: string) => void;
  onUpdateApplication?: (application: Application) => void;
}

const Applications = ({
  applications,
  onDeleteApplication = () => {},
  onUpdateApplication = () => {},
}: Props) => {
  return (
    <Card className="rounded-lg">
      <CardContent>
        {applications.length > 0 ? (
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>Company</TableHead>
                <TableHead>Role</TableHead>
                <TableHead>Status</TableHead>
                <TableHead className="text-center">Actions</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {applications.map((application) => (
                <ApplicationRow
                  key={application.id}
                  application={application}
                  onDeleteApplication={onDeleteApplication}
                  onUpdateApplication={onUpdateApplication}
                />
              ))}
            </TableBody>
          </Table>
        ) : (
          <div className="flex h-full items-center justify-center">
            <p className="text-gray-500">No applications yet</p>
          </div>
        )}
      </CardContent>
    </Card>
  );
};

export default Applications;
