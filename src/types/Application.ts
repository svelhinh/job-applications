import type { ApplicationStatus } from "./ApplicationStatus";

interface Application {
  id: string;
  company: string;
  role: string;
  status: ApplicationStatus["value"];
}

export type { Application };
