import type { ApplicationStatus } from "./types/ApplicationStatus";

export const applicationStatuses: ApplicationStatus[] = [
  {
    label: "Applied",
    value: "applied",
    tagColor: "bg-blue-500",
  },
  {
    label: "Interview",
    value: "interview",
    tagColor: "bg-green-500",
  },
  {
    label: "Offer",
    value: "offer",
    tagColor: "bg-yellow-500",
  },
  {
    label: "Rejected",
    value: "rejected",
    tagColor: "bg-red-500",
  },
];
